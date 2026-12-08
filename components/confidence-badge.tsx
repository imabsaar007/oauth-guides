import type { Confidence } from '@/lib/schema';
const colors: Record<Confidence,string> = { tested:'bg-green-100 text-green-800', docs:'bg-blue-100 text-blue-800', inferred:'bg-amber-100 text-amber-900', unknown:'bg-gray-100 text-gray-800' };
export function ConfidenceBadge({ confidence }: { confidence: Confidence }) { return <span className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${colors[confidence]}`}>{confidence}</span>; }
