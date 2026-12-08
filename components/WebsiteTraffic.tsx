'use client';
import {useEffect} from 'react';
import {usePathname,useSearchParams} from 'next/navigation';
import {trafficSession} from '@/lib/traffic-session';
import {captureAttribution,trafficChannel} from '@/lib/attribution';
/** No URL, search text, answers, IP, contact fields or persistent person ID sent. One exception: a direct-mail postcard visit sends
 * the mailed business's campaign code (below), which identifies the business we mailed, never the visitor's device or contact. */
export function WebsiteTraffic(){
 const path=usePathname(),query=useSearchParams();
 useEffect(()=>{
  if(process.env.NEXT_PUBLIC_FB_FUNNEL_ENABLED!=='true'||query.get('preview')==='1')return;
  // Cold-email pages emit their own campaign/layout cell through the form tracker.
  if(path==='/email/contractors/long'||path==='/email/contractors/step')return;
  const routes:Record<string,string>={'/':'home','/contractors':'contractors','/contractor':'contractor','/contractor-test':'contractor_test','/commercial-property':'commercial_property','/commercial-property-quote':'commercial_property','/roofers-free-leads':'roofer_offer','/religious':'religious'};
  const ids:Record<string,string>={};for(const [key,value]of [['ad_id','adId'],['adset_id','adsetId'],['campaign_id','campaignId']]){const id=query.get(key);if(id&&/^\d{5,30}$/.test(id))ids[value]=id;}
  // Direct-mail postcards (Kevin 2026-12-08): the QR carries utm_term=fl+5 base-36 chars, one per mailed business. The CRM
  // collector only accepts numeric ids, so a postcard page view sends that code as adsetId 91208 + base-36 value (13 digits,
  // reversible, cannot collide with Meta's 18-digit ids). Any other visitor never enters this branch.
  const mail=query.get('utm_medium')==='direct_mail'&&/^fl[a-z0-9]{5}$/.exec(query.get('utm_term')||'');
  if(mail&&!ids.adsetId)ids.adsetId='91208'+String(parseInt(mail[0].slice(2),36)).padStart(8,'0');
  const event={eventId:crypto.randomUUID(),sessionId:trafficSession(),cellId:`site__${routes[path]||'other'}__page__v1`,version:'2026-09-12-v1',event:'page_view',elapsedMs:0,...ids,channel:trafficChannel(captureAttribution())};
  // One event per mounted navigation; StrictMode cleanup cancels the initial dev effect.
  const timer=setTimeout(()=>{void fetch('https://crm.cohesiveinsure.com/api/webhooks/fb-funnel',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({events:[event]}),keepalive:true}).catch(()=>{});},0);
  return()=>clearTimeout(timer);
 },[path,query]);
 return null;
}
