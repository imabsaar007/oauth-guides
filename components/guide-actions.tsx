'use client';
import { useState } from 'react';
export function GuideActions({markdown,slug}:{markdown:string;slug:string}) {
 const [status,setStatus]=useState('');
 const [fallback,setFallback]=useState<string|null>(null);
 async function copy(value:string,label:string){
  setFallback(null);
  try { await navigator.clipboard.writeText(value); setStatus(`${label} copied.`); }
  catch { setFallback(value); setStatus('Clipboard unavailable. Select and copy the text below.'); }
 }
 function download(){ const url=URL.createObjectURL(new Blob([markdown],{type:"text/markdown;charset=utf-8"})); const a=document.createElement("a"); a.href=url; a.download=`${slug}.md`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); setStatus("Markdown download requested."); }
 return <div className="guide-actions space-y-2"><div className="flex flex-wrap gap-2"><button type="button" className="secondary" onClick={()=>copy(markdown,'Markdown')}>Copy as Markdown</button><button type="button" className="primary" onClick={()=>copy(window.location.href,'URL')}>Copy link</button><button type="button" className="secondary" onClick={download}>Download as Markdown</button></div><p role="status" className="text-sm text-slate-600">{status}</p>{fallback!==null&&<textarea aria-label="Copy manually" readOnly value={fallback} onFocus={e=>e.currentTarget.select()} className="field h-32"/>}</div>;
}
