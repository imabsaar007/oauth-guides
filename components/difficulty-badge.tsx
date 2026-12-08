import type { Difficulty } from '@/lib/schema';
const colors: Record<Difficulty,string> = {1:'bg-green-100 text-green-800',2:'bg-lime-100 text-lime-800',3:'bg-yellow-100 text-yellow-900',4:'bg-orange-100 text-orange-900',5:'bg-red-100 text-red-800'};
export function DifficultyBadge({ score }: { score: Difficulty }) { return <span className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${colors[score]}`}>Difficulty {score}/5</span>; }
