"use client";
import { useState } from 'react';
import Link from 'next/link';
import { scenarios, type Scenario } from '../../../lib/phase5/fixtures';
const labels: Record<Scenario,string> = {not_started:'Not started',awaiting_clinician:'Awaiting clinician',review_complete:'Review complete (no decision shown)',closed:'Closed'};
export default function IntegrationPreview(){
 const [scenario,setScenario]=useState<Scenario>('not_started');
 const [result,setResult]=useState<string>('');
 const [busy,setBusy]=useState(false);
 async function run(){setBusy(true);setResult('');try{
 const response=await fetch('/api/alture/demo?scenario='+encodeURIComponent(scenario),{cache:'no-store'});
 if(!response.ok) throw new Error('Unavailable');
 setResult(JSON.stringify(await response.json(),null,2));
 }catch{setResult('Demo unavailable. Check your local server.');}finally{setBusy(false);}}
 return <section className="p2section"><p className="p2tag">ALTURE / Developer preview</p><h1>Integration preview.</h1><p className="p2notice">Fictional states only. No patient information, clinical decisions or purchases.</p><label htmlFor="scenario">Sample care state</label><br/><select id="scenario" value={scenario} disabled={busy} onChange={e=>{setScenario(e.target.value as Scenario);setResult('');}} style={{padding:12,margin:'12px 0',maxWidth:'100%',border:'1px solid #958a7d'}}>{scenarios.map(s=><option key={s} value={s}>{labels[s]}</option>)}</select><br/><button className="p2button" disabled={busy} onClick={run}>{busy?'Loading…':'Test demo API'}</button><pre aria-live="polite" style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',padding:20,background:'#e4ddd3',margin:'20px 0'}}>{result || 'Select a fictional state and run the test.'}</pre><Link href="/how-it-works">Return to the care guide ↗</Link></section>;
}
