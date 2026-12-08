'use client';
import Link from 'next/link';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section className="panel space-y-4"><h1 className="text-xl font-semibold">Research workspace unavailable</h1><p role="alert">Something went wrong. Try again or return to the guide library.</p><button className="primary" onClick={reset}>Try again</button> <Link href="/" className="secondary">Library</Link></section>}
