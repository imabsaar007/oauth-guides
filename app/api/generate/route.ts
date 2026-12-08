import {
  generateGuide,
  type Progress
} from '@/lib/research-agent';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST(req: Request) {

  // Validate server configuration.
  if (
    !process.env.LLM_API_KEY ||
    !process.env.SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    console.error('[API] Missing server configuration');

    return Response.json(
      { error: 'Server configuration is incomplete.' },
      { status: 503 }
    );
  }

  // Parse incoming request.
  let query: unknown;

  try {
    query = (await req.json()).query;
  } catch {
    return Response.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }

  // Validate user input.
  if (
    typeof query !== 'string' ||
    !query.trim() ||
    query.length > 300
  ) {
    return Response.json(
      {
        error: 'Enter an app name or URL (max 300 characters).'
      },
      { status: 400 }
    );
  }

  const input = query.trim();
  const controller = new AbortController();
  const encoder = new TextEncoder();

  let streamClosed = false;

  // Leave five seconds for cleanup before platform timeout.
  const timer = setTimeout(() => {
    controller.abort();
  }, 55000);

  const handleAbort = () => {
    streamClosed = true;
    controller.abort();
    clearTimeout(timer);
  };

  req.signal.addEventListener(
    'abort',
    handleAbort,
    { once: true }
  );

  if (req.signal.aborted) {
    handleAbort();
  }

  const cleanup = () => {
    clearTimeout(timer);

    req.signal.removeEventListener(
      'abort',
      handleAbort
    );
  };

  // Server-Sent Events stream.
  const stream = new ReadableStream<Uint8Array>({

    async start(streamController) {

      const emit = (event: Progress) => {

        if (streamClosed || req.signal.aborted) {
          return;
        }

        try {
          streamController.enqueue(
            encoder.encode(
              `data: ${JSON.stringify(event)}\n\n`
            )
          );
        } catch {
          streamClosed = true;
          controller.abort();
        }
      };

      try {

        await generateGuide(
          input,
          emit,
          controller.signal
        );

      } catch (error) {

        console.error(
          '[Research API]',
          error instanceof Error
            ? error.message
            : 'Unknown error'
        );

        emit({
          type: 'error',
          message: controller.signal.aborted
            ? 'Research timed out. Please retry.'
            : error instanceof Error
              ? error.message
              : 'Research failed.'
        });

      } finally {

        cleanup();

        try {
          streamController.close();
        } catch {
          // Stream may already have been cancelled.
        }

        streamClosed = true;
      }
    },

    cancel() {
      streamClosed = true;
      controller.abort();
      cleanup();
    }

  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no'
    }
  });
}