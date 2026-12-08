import { generateGuide, type Progress } from '@/lib/research-agent';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=60;
export async function POST(req:Request){
 if(!process.env.LLM_API_KEY)return Response.json({error:'Set LLM_API_KEY on the server.'},{status:503});
 let query:unknown;try{query=(await req.json()).query;}catch{return Response.json({error:'Invalid request'},{status:400});}
 if(typeof query!=='string'||!query.trim()||query.length>300)return Response.json({error:'Enter an app name or URL (max 300 characters).'},{status:400});
 const input=query.trim();const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),55000);req.signal.addEventListener('abort',()=>controller.abort(),{once:true});
 const stream=new ReadableStream<Uint8Array>({async start(c){const emit=(e:Progress)=>{if(!req.signal.aborted)c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`));};try{await generateGuide(input,emit,controller.signal);}catch(e){emit({type:'error',message:controller.signal.aborted?'Research timed out. Please retry.':e instanceof Error?e.message:'Research failed.'});}finally{clearTimeout(timer);try{c.close();}catch{}}},cancel(){controller.abort();clearTimeout(timer);}});
 return new Response(stream,{headers:{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-cache, no-transform','X-Accel-Buffering':'no'}});
}
