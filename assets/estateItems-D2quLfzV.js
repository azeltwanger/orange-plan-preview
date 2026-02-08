import{f as c,h as i,s as n}from"./index-BY_74nJI.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],l=c("Package",d),r="estate_items";async function f({orderBy:t="name"}={}){const e=t.startsWith("-"),s=e?t.slice(1):t,{data:a,error:o}=await n.from(r).select("*").order(s,{ascending:!e});if(o)throw o;return a||[]}async function w(t){const e=await i();if(!e)throw new Error("Not authenticated");const{data:s,error:a}=await n.from(r).insert({...t,user_id:e}).select().single();if(a)throw a;return s}async function p(t,e){const{data:s,error:a}=await n.from(r).update({...e,updated_at:new Date().toISOString()}).eq("id",t).select().single();if(a)throw a;return s}export{l as P,w as c,f as g,p as u};
