import{c,r as s}from"./index-BnPKxNdf.js";import{u as r,r as d}from"./firebase-Dy2W1XgC.js";const b=c("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]),l="North Eastern Mindanao State University",p="Cagwait Campus · University Library";function m(){const e=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Manila"}).slice(0,4),t=Array.from(crypto.getRandomValues(new Uint8Array(4)),a=>a.toString(16).padStart(2,"0")).join("").toUpperCase();return`NEMSU-LIB-${e}-${t}`}async function y(e,t,a){const o=Date.now(),n={certificateNo:(a==null?void 0:a.status)==="valid"?a.certificateNo:m(),studentId:e.id,studentName:e.name,course:e.course||"",year:e.year??null,status:"valid",issuedAt:o,issuedBy:t||"Administrator",updatedAt:o};return await r(d(s()),{[`students/${e.id}/clearanceStatus`]:"cleared",[`students/${e.id}/updatedAt`]:o,[`clearanceCertificates/${e.id}`]:n}),n}async function g(e,t){const a=Date.now(),o={[`students/${e.id}/clearanceStatus`]:"not_cleared",[`students/${e.id}/updatedAt`]:a};t&&t.status!=="revoked"&&(o[`clearanceCertificates/${e.id}/status`]="revoked",o[`clearanceCertificates/${e.id}/updatedAt`]=a),await r(d(s()),o)}const i=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function h(e){const t=new Date(e.issuedAt).toLocaleDateString("en-PH",{timeZone:"Asia/Manila",year:"numeric",month:"long",day:"numeric"}),a=e.status==="revoked",o=`<!doctype html><html><head><meta charset="utf-8"><title>Clearance ${i(e.certificateNo)}</title>
<style>
  @page { size: A4 landscape; margin: 12mm }
  body { font-family: Georgia, 'Times New Roman', serif; color: #1e293b; margin: 0 }
  .page { border: 10px double #1e3a8a; padding: 36px 56px; min-height: 160mm; position: relative; box-sizing: border-box }
  .center { text-align: center }
  .inst { font-size: 22px; font-weight: bold; letter-spacing: 1px; color: #1e3a8a; text-transform: uppercase }
  .campus { font-size: 14px; color: #475569; margin-top: 4px }
  h1 { font-size: 40px; margin: 28px 0 6px; letter-spacing: 3px; color: #1e3a8a }
  .sub { font-size: 14px; color: #64748b; letter-spacing: 2px; text-transform: uppercase }
  .body { font-size: 18px; line-height: 1.8; margin: 28px auto; max-width: 720px }
  .name { font-size: 30px; font-weight: bold; border-bottom: 2px solid #1e293b; display: inline-block; padding: 0 24px; margin: 8px 0 }
  .meta { display: flex; justify-content: space-between; margin-top: 40px; font-size: 13px; font-family: Arial, sans-serif }
  .sign { text-align: center; min-width: 240px } .sign .line { border-top: 1px solid #1e293b; margin-top: 48px; padding-top: 4px }
  .no { font-family: 'Courier New', monospace; font-weight: bold; font-size: 15px }
  .void { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 120px; color: rgba(185,28,28,.25); transform: rotate(-20deg); font-family: Arial; font-weight: bold }
</style></head><body><div class="page">
  ${a?'<div class="void">REVOKED</div>':""}
  <div class="center"><div class="inst">${i(l)}</div><div class="campus">${i(p)}</div>
  <h1>LIBRARY CLEARANCE</h1><div class="sub">Certificate of No Library Obligation</div></div>
  <div class="body center">This is to certify that<br><span class="name">${i(e.studentName)}</span><br>
  Student ID <b>${i(e.studentId)}</b>${e.course?`, ${i(e.course)}`:""}${e.year?`, Year ${i(e.year)}`:""},<br>
  has returned all borrowed library materials and has no outstanding obligations with the University Library as of <b>${i(t)}</b>.</div>
  <div class="meta">
    <div>Certificate No.<br><span class="no">${i(e.certificateNo)}</span><br><br>Date issued: ${i(t)}<br>Issued by: ${i(e.issuedBy)}</div>
    <div class="sign"><div class="line">Librarian</div></div>
  </div>
</div><script>window.onload = () => setTimeout(() => window.print(), 300)<\/script></body></html>`,n=window.open("","_blank");if(!n)throw new Error("Allow pop-ups for this site to print the certificate.");n.document.write(o),n.document.close()}export{p as C,l as I,b as P,g as h,y as i,h as p};
