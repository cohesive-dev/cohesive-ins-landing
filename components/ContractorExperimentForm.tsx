'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {INDUSTRIES,QUESTION_OPTIONS,LABELS,fieldsFor,validField,normalizeAnswers,validExperiment,type Answers} from '@/lib/contractor-experiment';
import {captureAttribution,attributionDetails} from '@/lib/attribution';
import {attachFunnelTracker} from '@/lib/funnel-tracker';
import {trackRedditLead} from '@/lib/reddit-pixel';
import {coldEmailContext,isColdIndustry,type ColdLayout} from '@/lib/cold-email-landing';
import {ContractorFormActions,ContractorFormSuccess} from '@/components/ContractorFormPresentation';
import ContractorQuestionSet from '@/components/ContractorQuestionSet';
import ContractorPageHero,{contractorMainClass,contractorFormClass,contractorButtonClass} from '@/components/ContractorPageTheme';
import {FULL_LABELS,fullScreens,validFullField,normalizeFull,wcCoverage} from '@/lib/contractor-full-form';
import {TRADES} from '@/lib/contractor-trades';
import AddressAutocomplete from '@/components/AddressAutocomplete';
import PartialCaptureDisclosure from '@/components/PartialCaptureDisclosure';
import {contractorFallbackReason} from '@/lib/contractor-landing-params';
import {contractorSourceDetails} from '@/lib/contractor-source';
import {contractorArmFromRandom,contractorHeroFromRandom,contractorFormVersion,tradeChips,CHIP_LABEL,type ContractorArm,type ContractorHero} from '@/lib/contractor-arm';
import TradeSearch from '@/components/TradeSearch';
import {PHONE_DISPLAY,PHONE_E164} from '@/lib/entity';
import {ORG_ADDRESS} from '@/lib/entity';

// promo='software100': the /contractor-software landing for the field-service-software ads (Nam 11/20).
// Adds the offer + named software to the lead's details so quoting re-rates Encore with a $0 broker fee.
export default function ContractorExperimentForm({coldLayout,promo}:{coldLayout?:ColdLayout;promo?:'software100'}={}){
 const query=useSearchParams();
 const promoDetails=useMemo(()=>promo==='software100'?[{label:'Promo',value:'software100: $100 off general liability policy (Encore states, re-rate with $0 broker fee)'},
   ...(/^[a-z0-9_]{2,30}$/.test(query.get('sw')||'')?[{label:'Software named in ad',value:query.get('sw')!}]:[])]:[],[promo,query]);
 const cold=useMemo(()=>coldLayout?coldEmailContext(query,coldLayout):null,[query,coldLayout]);
 const fallbackReason=coldLayout?null:contractorFallbackReason(query);
 // Staged (Kevin 2026-10-14): the workers' comp question exists only on the paid form with ?wc=1.
 // Without it nothing below changes: no question, no answer, no `coverage` key.
 const askWc=!coldLayout&&query.get('wc')==='1';
 const industry=cold?.industry||(fallbackReason?'contractor':query.get('industry')||'');
 const angle=coldLayout?'coi':fallbackReason?(fallbackReason.startsWith('missing_')?'missing_params':'invalid_params'):query.get('angle')||'';
 const valid=!!fallbackReason||validExperiment(industry,angle)&&(!coldLayout||isColdIndustry(industry));
 const industryLabel=INDUSTRIES[industry as keyof typeof INDUSTRIES]||'Contractor';
 const [assignedLayout,setLayout]=useState<'step'|'long'|null>(null),[answers,setAnswers]=useState<Answers>({});
 const [arm,setArm]=useState<ContractorArm|null>(null),[hero,setHero]=useState<ContractorHero>('ai');
 // The WC question leads page 1 on wc=1 ads, so those visitors always see the short arm's order.
 const armUsed:ContractorArm|null=arm==='trade_first'&&askWc?'short':arm;
 const confirmedSave=armUsed==='short'||armUsed==='trade_first',tradeFirst=armUsed==='trade_first';
 const [otherTradeOpen,setOtherTradeOpen]=useState(false);
 const layout=coldLayout||assignedLayout;
 const [step,setStep]=useState(0),[status,setStatus]=useState('idle'),[error,setError]=useState('');
 const form=useRef<HTMLFormElement>(null),tracker=useRef<ReturnType<typeof attachFunnelTracker>|null>(null);
 const submission=useRef<string>('');
 const sentPartial=useRef(false),partialInFlight=useRef(false);
 const capturePartial=useRef<()=>Promise<boolean>>(async()=>false);
 const sourceAtEntry=useRef<ReturnType<typeof contractorSourceDetails>|null>(null);
 const honeypot=useRef<HTMLInputElement>(null);
 const cellId=cold?.cellId||`${industry}__${angle}__${layout}__v1`;
 // Both paid arms now have two pages. Distinct versions keep this release separate
 // from the earlier seven-screen test in first-party and CRM reporting.
 // 2026-11-19 (v2): the current-premium question is gone, and versions carry the arm and the hero variant.
 const formVersion=coldLayout?'2026-09-12-v1':armUsed?contractorFormVersion(armUsed,hero):'2026-11-07-two-page-current-v1';
 const labels=coldLayout?LABELS:FULL_LABELS;
 const sourceDetails=useMemo(()=>cold?[{label:'Acquisition channel',value:'Cold email landing'},
   {label:'Cold email campaign',value:cold.campaign},{label:'Landing layout',value:coldLayout!}]:fallbackReason?[
     {label:'Landing fallback reason',value:fallbackReason},
     {label:'Landing form mode',value:'Generic contractor fallback; trade not inferred'},
   ]:[],[cold,coldLayout,fallbackReason]);
 useEffect(()=>{if(!coldLayout)sourceAtEntry.current ??= contractorSourceDetails(new URLSearchParams(window.location.search));},[coldLayout]);
 useEffect(()=>{
   if(!layout||!valid||query.get('preview')==='1')return;
   const capture=async()=>{
    if(sentPartial.current)return true;
    if(partialInFlight.current||status==='sending'||status==='saving'||status==='done')return false;
    const email=validField('email',answers.email)?answers.email:undefined;
    const phone=validField('phone',answers.phone)?answers.phone:undefined;
    if(!email&&!phone)return false;
    submission.current ||=crypto.randomUUID();
    const details=[{label:'Experiment cell',value:cellId},{label:'Form version',value:formVersion},
      ...(armUsed==='short'?[{label:'Website form arm',value:'short-first-v1'}]:armUsed==='trade_first'?[{label:'Website form arm',value:'trade-first-v1'}]:armUsed==='current'&&process.env.NEXT_PUBLIC_CONTRACTOR_SHORT_FIRST_AB!=='false'?[{label:'Website form arm',value:'current-v1'}]:[]),...(!coldLayout?[{label:'Website hero',value:hero}]:[]),
      {label:'Submission id',value:submission.current},{label:'Session id',value:tracker.current?.sessionId||'unavailable'},
      {label:'Advertised industry (not confirmed trade)',value:industryLabel},...sourceDetails,...promoDetails,
      ...Object.entries(answers).filter(([k])=>!['email','phone','fullName'].includes(k)&&(askWc||k!=='wcRequested')).map(([k,value])=>({label:labels[k],value})),
      ...attributionDetails(captureAttribution()),
      ...(!captureAttribution().landing_page?[{label:'Landing page',value:window.location.pathname}]:[]),
      ...(!coldLayout?(sourceAtEntry.current??contractorSourceDetails(new URLSearchParams(query.toString()))):[])];
    const coverage=askWc?wcCoverage(answers.wcRequested):undefined;
    const body=JSON.stringify({name:answers.fullName,email,phone,company:answers.legalName,businessType:'Contractor enquiry - work unconfirmed',source:'contractors-landing',partial:true,final:true,details,website:honeypot.current?.value||'',...(coverage?{coverage}:{})});
    if(coldLayout){sentPartial.current=navigator.sendBeacon('/api/intake',new Blob([body],{type:'application/json'}));return sentPartial.current;}
    partialInFlight.current=true;
    try{const res=await fetch('/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true});
      const result=await res.json();if(res.ok&&result.ok===true&&result.notification==='sent'){sentPartial.current=true;
        // ChatGPT ads get the same saved-contact Lead as Meta; the event id is the per-contact acquisition id, so a later full submit dedupes.
        if(result.conversion?.eligible===true&&typeof result.conversion.eventId==='string'){(window as unknown as {fbq?:(...args:unknown[])=>void}).fbq?.('track','Lead',{}, {eventID:result.conversion.eventId});
         (window as unknown as {oaiq?:(...args:unknown[])=>void}).oaiq?.('measure','lead_created',{type:'customer_action'},{event_id:result.conversion.eventId});}
        tracker.current?.emit('contact_saved',undefined,submission.current);void tracker.current?.flush();return true;}
    }catch{/* retain leave/idle retry; never block completion */}finally{partialInFlight.current=false;}
    return false;
   };
   capturePartial.current=capture;
   const hidden=()=>{if(document.visibilityState==='hidden')capture();};
   // Wait for a real abandonment signal or 120 seconds without another answer.
   // Capturing immediately after the contact screen used to freeze the partial
   // before any later underwriting answers could be included.
   const timer=setTimeout(capture,120000);
   window.addEventListener('pagehide',capture);document.addEventListener('visibilitychange',hidden);
   return()=>{clearTimeout(timer);window.removeEventListener('pagehide',capture);document.removeEventListener('visibilitychange',hidden);};
 },[answers,status,layout,industry,industryLabel,query,cellId,valid,sourceDetails,promoDetails,formVersion,coldLayout,labels,askWc,armUsed,hero]);
 useEffect(()=>{
   if(!valid)return;
   if(coldLayout)return;
   let chosenArm:ContractorArm='current',chosenHero:ContractorHero='ai';
   if(process.env.NEXT_PUBLIC_CONTRACTOR_SHORT_FIRST_AB!=='false'){
     try{const stored=localStorage.getItem('cohesive_contractor_short_first_ab_v1');if(stored==='current'||stored==='short'||stored==='trade_first')chosenArm=stored;else{chosenArm=contractorArmFromRandom(crypto.getRandomValues(new Uint32Array(1))[0]);localStorage.setItem('cohesive_contractor_short_first_ab_v1',chosenArm);}}catch{/* current form if assignment cannot persist */}
   }
   try{const storedHero=localStorage.getItem('cohesive_contractor_hero_ab_v1');if(storedHero==='ai'||storedHero==='trust')chosenHero=storedHero;else{chosenHero=contractorHeroFromRandom(crypto.getRandomValues(new Uint32Array(1))[0]);localStorage.setItem('cohesive_contractor_hero_ab_v1',chosenHero);}}catch{/* AI hero if assignment cannot persist */}
   // Preview controls never enter production experiment assignment or lead submission.
   if(query.get('preview')==='1'&&(query.get('arm')==='short'||query.get('arm')==='trade_first'))chosenArm=query.get('arm') as ContractorArm;
   if(query.get('preview')==='1'&&(query.get('hero')==='ai'||query.get('hero')==='trust'))chosenHero=query.get('hero') as ContractorHero;
   // A and B share the same two-page layout; B alone confirms the contact save.
   // The long preview remains available for visual QA, never for paid assignment.
   const previewLong=query.get('preview')==='1'&&query.get('layout')==='long'&&chosenArm==='current';
   const timer=setTimeout(()=>{setArm(chosenArm);setHero(chosenHero);setLayout(previewLong?'long':'step');},0);
   return()=>clearTimeout(timer);
 },[industry,angle,query,coldLayout,valid]);
 useEffect(()=>{
   if(!layout||!form.current||!valid||query.get('preview')==='1')return;
   const ids:Record<string,string>={};
   if(!coldLayout)for(const [q,k]of [['ad_id','adId'],['adset_id','adsetId'],['campaign_id','campaignId']]){const v=query.get(q);if(v&&/^\d{5,30}$/.test(v))ids[k]=v;}
   tracker.current=attachFunnelTracker(form.current,{cellId,version:formVersion,...ids});
   if(coldLayout){tracker.current.emit('page_view');void tracker.current.flush();}
   return()=>{tracker.current?.dispose();tracker.current=null;};
 },[layout,query,cellId,coldLayout,valid,formVersion]);
 if(!valid&&coldLayout)return <main className="max-w-xl mx-auto p-8"><h1 className="text-3xl font-bold">Get a contractor insurance quote</h1><p className="my-4">What type of work do you do?</p><ul className="space-y-3">{Object.entries(INDUSTRIES).map(([id,name])=><li key={id}><a className="underline" href={`?${new URLSearchParams({...Object.fromEntries(query),industry:id})}`}>{name}</a></li>)}</ul><a className="mt-6 inline-block underline" href="/contractors">Another trade</a></main>;
 if(!layout)return <main className="p-8">Loading your quote request…</main>;
 const originalScreens=coldLayout?fieldsFor(answers,layout).map(k=>[k]):fullScreens(answers,askWc);
 const firstPage=coldLayout?[]:[...originalScreens[0],'trade'];
 const screens=coldLayout?originalScreens:[firstPage,originalScreens.flat().filter(k=>!firstPage.includes(k))],lastStep=screens.length-1;
 const fields=screens.flat(),shown=layout==='step'?screens[Math.min(step,lastStep)]:fields;
 const fieldValid=coldLayout?validField:validFullField;
 const offer=angle==='free_gen',label=industryLabel,preview=query.get('preview')==='1';
 const googleSearch=!coldLayout&&query.get('utm_source')==='google'&&query.get('utm_medium')==='cpc'&&(industry==='roof'||industry==='tree');
 function update(k:string,v:string){setError('');form.current?.querySelector(`[data-funnel-field="${k}"]`)?.removeAttribute('data-missing');if(!k.endsWith('RawText')&&answers[k]!==v&&fieldValid(k,v)&&v)tracker.current?.emit('field_complete',k);setAnswers(a=>coldLayout?normalizeAnswers({...a,[k]:v}):normalizeFull(a,k,v));}
 function showFieldError(k:string){
   // Kevin 2026-11-19: 14 of 101 visitors who reached the end of page 2 left at a greyed-out button because one
   // question was skipped. The button now always submits; this names, outlines and scrolls to what is missing.
   const wrapper=form.current?.querySelector<HTMLElement>(`[data-funnel-field="${k}"]`);
   const question=wrapper?.querySelector('span')?.textContent?.replace(/\s*\*\s*$/,'').trim()||labels[k];
   form.current?.querySelectorAll('[data-missing="true"]').forEach(el=>el.removeAttribute('data-missing'));
   wrapper?.setAttribute('data-missing','true');
   setError(answers[k]?`Please check: ${question}`:`Please answer: ${question}`);
   tracker.current?.emit('field_error',k);
   const control=document.getElementById(k)||form.current?.querySelector<HTMLElement>(`[data-funnel-field="${k}"] input, [data-funnel-field="${k}"] select, [data-funnel-field="${k}"] summary`);
   control?.scrollIntoView({block:'center',behavior:'smooth'});
   if(control?.getAttribute('role')==='group')control.querySelector('button')?.focus();else control?.focus();
 }
 async function submit(e:React.FormEvent){
   e.preventDefault();
   if(layout==='step'&&step<lastStep){const invalid=shown.find(k=>!fieldValid(k,answers[k]));if(invalid){showFieldError(invalid);return;}
    if(confirmedSave&&step===0&&!preview){
      const save=capturePartial.current;
      setStatus('saving');
      const saved=await save();
      setStatus('idle');
      if(!saved){setError('We could not save your details. Please try again.');return;}
    }
    setError('');setStep(step+1);return;}
   const invalid=fields.find(k=>!fieldValid(k,answers[k]));if(invalid){showFieldError(invalid);return;}
   if(preview){setStatus('done');return;}
   if(status==='sending')return;
   setStatus('sending');setError('');
   submission.current ||=crypto.randomUUID();
   const details=[
    {label:'Experiment cell',value:cellId},
    {label:'Form version',value:formVersion},
    ...(armUsed==='short'?[{label:'Website form arm',value:'short-first-v1'}]:armUsed==='trade_first'?[{label:'Website form arm',value:'trade-first-v1'}]:armUsed==='current'&&process.env.NEXT_PUBLIC_CONTRACTOR_SHORT_FIRST_AB!=='false'?[{label:'Website form arm',value:'current-v1'}]:[]),...(!coldLayout?[{label:'Website hero',value:hero}]:[]),
    {label:'Session id',value:tracker.current?.sessionId||'unavailable'},
    {label:'Submission id',value:submission.current},
    {label:'Advertised industry (not confirmed trade)',value:label},...sourceDetails,...promoDetails,
    {label:'Marketing offer',value:offer?'free lead gen - outreach after insurance bind':'insurance quote'},
    {label:'Actual work and business state',value:'Confirm during follow-up before quoting'},
    ...Object.entries(answers).filter(([k])=>!['email','phone','fullName'].includes(k)&&(askWc||k!=='wcRequested')).map(([k,v])=>({label:labels[k],value:v})),
    ...attributionDetails(captureAttribution()),
    ...(!captureAttribution().landing_page?[{label:'Landing page',value:window.location.pathname}]:[]),
    ...(!coldLayout?(sourceAtEntry.current??contractorSourceDetails(new URLSearchParams(query.toString()))):[]),
   ];
   const coverage=askWc?wcCoverage(answers.wcRequested):undefined;
   try{
    const res=await fetch('/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:answers.fullName,email:answers.email,phone:answers.phone,company:answers.legalName,businessType:`Contractor enquiry - advertised ${label}; actual work unconfirmed`,source:'contractors-landing',details,eventId:submission.current,website:honeypot.current?.value||'',...(coverage?{coverage}:{})})});
    const result=await res.json();
    if(!res.ok||result.ok!==true)throw new Error(typeof result.error==='string' ? result.error : 'We could not save your request. Please try again.');
    tracker.current?.emit('intake_accepted',undefined,submission.current);void tracker.current?.flush();
    if(result.conversion?.eligible===true&&typeof result.conversion.eventId==='string')
    {(window as unknown as {fbq?:(...args:unknown[])=>void}).fbq?.('track','Lead',{}, {eventID:result.conversion.eventId});
     (window as unknown as {oaiq?:(...args:unknown[])=>void}).oaiq?.('measure','lead_created',{type:'customer_action'},{event_id:result.conversion.eventId});
     trackRedditLead(result);}
    if(googleSearch&&result.crm==='sent'&&result.conversion?.eligible===true&&typeof result.conversion.eventId==='string')
     (window as unknown as {gtag?:(...args:unknown[])=>void}).gtag?.('event','conversion',{
      send_to:'AW-18581087843/P5k2CJ2upLodEOPMk5xF',value:1,currency:'USD',
     });
    setStatus('done');
   }catch(err){tracker.current?.emit('submit_error');setStatus('error');const message=err instanceof Error?err.message:'Something went wrong. Please try again.';setError(googleSearch?message.replaceAll('(929) 594-5450','(857) 578-4979'):message);}
 }
 if(status==='done'&&!coldLayout&&!preview)return <ContractorFormSuccess googleSearch={googleSearch}/>;
 if(status==='done')return <main className="max-w-xl mx-auto p-8"><h1 className="text-3xl font-bold">{preview?'Preview complete. Nothing sent.':'Thanks - we received your request.'}</h1><p>We’ll contact you about your business insurance{offer?' and the free lead gen offer':''}.</p></main>;
 return <main className={coldLayout?'mx-auto max-w-2xl p-6 text-slate-900':contractorMainClass}>{coldLayout?<><p>Cohesive Insurance Services</p><h1 className="my-6 text-3xl font-bold">{offer?`${label}: free lead gen. Up to 6 leads.`:`Get a ${label.toLowerCase()} insurance quote.`}</h1></>:<ContractorPageHero title={promo==='software100'?`${industry&&!fallbackReason?industryLabel:'Contractors'}: $100 off your general liability policy`:askWc?'Insurance built for contractors':googleSearch?(industry==='roof'?'Roofing general liability quotes':'Tree service general liability quotes'):industry==='fire_sprinkler'?'Insurance quotes for fire sprinkler contractors':industry==='home_builder'?'Insurance quotes for new home builders':undefined}>{googleSearch?industry==='roof'?'A real roofer received a $1,795/year occurrence GL quote (about $150/mo), residential and commercial roofing included. Tell us about your work to compare options.':'Our most common tree-service GL quote is $1,371.18/year: no height limit, cranes and bucket trucks fine. Tell us about your work to compare options.':hero==='trust'&&!askWc?<>Licensed insurance agency. A real agent reviews every quote. <a href={`tel:${PHONE_E164}`} className="whitespace-nowrap font-semibold underline">{PHONE_DISPLAY}</a></>:undefined}</ContractorPageHero>}
 <div className={coldLayout?undefined:'mx-auto max-w-2xl px-5 sm:px-6'}>
 {offer&&coldLayout&&<p className="mb-6">Bind your business insurance with us and we’ll run an email outreach campaign to property and facility managers in your service area at no extra charge.</p>}
 {offer&&coldLayout&&<figure className="mb-6"><img src={`/contractor-proof/${industry}-reply.png`} alt={`Actual ${label.toLowerCase()} outreach reply excerpt`} className="w-full rounded-lg border"/><figcaption className="text-xs mt-2 text-slate-600">Actual outreach reply - excerpt. An interested reply is not a booked job.</figcaption></figure>}
 {preview&&<p role="status">Preview only - no lead will be sent.</p>}
 </div>
 <form ref={form} onSubmit={submit} data-funnel-final={layout==='long'||step===lastStep?'true':'false'} className={coldLayout?"space-y-6":confirmedSave&&step===0?'mx-auto max-w-2xl space-y-5 px-5 py-5 sm:px-6':contractorFormClass}>
 <div aria-hidden="true" style={{position:'absolute',left:'-10000px'}}><label>Leave this field empty<input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" /></label></div>
 {layout==='step'&&<div>
   <>
     {!coldLayout&&step===0?<p><strong>Just 2 short steps.</strong> Step 1 of {screens.length} takes under a minute.</p>:<p>Step {step+1} of {screens.length}{coldLayout?'':step===0?' · Your details':' · Business details'}</p>}
     <div className="mt-2 h-1.5 rounded-full bg-[#EEF1FF]" role="progressbar" aria-label="Form progress" aria-valuemin={0} aria-valuemax={screens.length} aria-valuenow={step+1}>
       <div className="h-full rounded-full bg-[#2040E7] transition-all" style={{width:`${((step+1)/screens.length)*100}%`}}/>
     </div>
   </>
 </div>}
 {confirmedSave&&step>0&&<p role="status" className="rounded-lg bg-[#EEF1FF] px-4 py-3 text-sm text-[#27455C]">Your contact details are saved. Answer the remaining questions so we can prepare an accurate quote.</p>}
 {!coldLayout?<>{tradeFirst&&step===0&&<div data-funnel-field="trade" className="space-y-2 rounded-lg data-[missing=true]:outline-2 data-[missing=true]:outline-offset-4 data-[missing=true]:outline-red-500">
   <span className="block text-base font-semibold text-[#131517]">What work do you do?</span>
   <div id="trade" role="group" aria-label="What work do you do?" className="grid grid-cols-2 gap-2">
    {tradeChips(query.get('industry')).map(t=><button type="button" key={t} aria-pressed={answers.trade===t} onClick={()=>{setOtherTradeOpen(false);update('trade',t);}} className={'min-h-[48px] touch-manipulation rounded-lg border px-3 py-2 text-base font-medium transition '+(answers.trade===t?'border-[#2040E7] bg-[#EEF1FF] text-[#1A33B9]':'border-[#D8DEF5] bg-white text-[#131517] hover:border-[#2040E7]')}>{CHIP_LABEL[t]||t}</button>)}
    <button type="button" aria-pressed={otherTradeOpen} onClick={()=>{setOtherTradeOpen(true);if(tradeChips(query.get('industry')).includes(answers.trade||''))update('trade','');}} className={'min-h-[48px] touch-manipulation rounded-lg border px-3 py-2 text-base font-medium transition '+(otherTradeOpen?'border-[#2040E7] bg-[#EEF1FF] text-[#1A33B9]':'border-[#D8DEF5] bg-white text-[#131517] hover:border-[#2040E7]')}>Something else</button>
   </div>
   {otherTradeOpen&&<TradeSearch value={answers.trade} onChange={v=>update('trade',v)} onRawChange={v=>update('tradeRawText',v)} options={TRADES} placeholder="Type to search trades" ariaLabel="Search for your trade"/>}
  </div>}
  {(!tradeFirst||step>0||!!answers.trade||otherTradeOpen)&&<ContractorQuestionSet f={answers} set={update} contactFirst askWorkersComp={askWc} compact={confirmedSave&&step===0} visible={layout==='step'?(tradeFirst&&step===0?shown.filter(k=>k!=='trade'):shown):undefined}/>}</>:<>
 {shown.map(k=><div key={k} data-funnel-field={k}><label htmlFor={k} className="block font-semibold mb-2">{LABELS[k]}{k==='mailingAddress'?' (optional)':' *'}</label>
 {k==='payroll'&&<p>Select $0 if you have no W2 payroll. Do not include subcontractor payments.</p>}
 {k==='trade'?<select id={k} name={k} required value={answers[k]||''} onChange={e=>update(k,e.target.value)} className="border rounded-lg p-4 w-full"><option value="" disabled>Select your primary trade</option>{TRADES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select>:k==='mailingAddress'?<AddressAutocomplete id={k} value={answers[k]} onChange={v=>update(k,v)} ariaLabel={LABELS[k]} placeholder="Street, city, state, ZIP"/>:k in QUESTION_OPTIONS?<div id={k} role="group" aria-label={LABELS[k]} className="flex flex-wrap gap-2">{QUESTION_OPTIONS[k as keyof typeof QUESTION_OPTIONS].map(v=><button type="button" key={v} aria-pressed={answers[k]===v} onClick={()=>update(k,v)} className={'min-h-[48px] touch-manipulation rounded-lg border px-4 py-3 text-[15px] font-medium transition '+(answers[k]===v?'border-[#2040E7] bg-[#EEF1FF] text-[#1A33B9]':'border-[#D8DEF5] bg-white text-[#131517] hover:border-[#2040E7]')}>{v}</button>)}</div>:
 <input id={k} name={k} required maxLength={200} type={k==='email'?'email':k==='phone'?'tel':'text'} autoComplete={k==='fullName'?'name':k==='email'?'email':k==='phone'?'tel':'organization'} value={answers[k]||''} onChange={e=>update(k,e.target.value)} className="border rounded-lg p-4 w-full"/>}</div>)}
 </>}
 {!coldLayout?<ContractorFormActions status={status} error={error} enabled={status!=='sending'&&status!=='saving'} next={layout==='step'&&step<lastStep} submitLabel={confirmedSave&&step===0?'Save my details and continue':undefined} disclosureFirst={confirmedSave&&step===0} onBack={layout==='step'&&step>0?()=>setStep(step-1):undefined}/>:<> {error&&<p role="alert">{error}</p>}
 <div className="flex gap-4">{layout==='step'&&step>0&&<button type="button" onClick={()=>setStep(step-1)} className="border rounded p-4">Back</button>}<button disabled={status==='sending'} className={coldLayout?"bg-blue-700 text-white rounded p-4":contractorButtonClass} type="submit">{status==='sending'?'Sending…':layout==='step'&&step<lastStep?'Next':'Get my insurance quote'}</button></div>
 <PartialCaptureDisclosure>By submitting, you request contact about your business insurance quote. {offer?'The free lead gen offer is included when you bind your business insurance with us. ':''}</PartialCaptureDisclosure></>}
 </form>{googleSearch&&<p className="mx-auto max-w-2xl px-5 pb-8 text-center text-xs text-[#6B6D71]">Cohesive Insurance Services · {ORG_ADDRESS} · <a href="tel:+18575784979" className="font-semibold underline">(857) 578-4979</a></p>}</main>;
}
