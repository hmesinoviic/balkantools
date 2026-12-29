"use client";
import {useState} from "react";
import {usePrefs} from "./Providers";
import {vat,shift,leave,bmi} from "@/lib/extraMath";
const defaults:Record<string,string[]>={
 "kalkulator-pdv":["100","17","KM","0"],
 "kalkulator-radnih-sati":["08:00","16:30","30","10","KM"],
 "kalkulator-godisnjeg-odmora":["2027-01-04","2027-01-10","","0"],
 "bmi-kalkulator":["75","180"]
};
export function ExtraTools({slug}:{slug:string}){
 const {tr:t,lang}=usePrefs();
 const [x,set]=useState(defaults[slug]);
 const update=(i:number,v:string)=>set(old=>old.map((s,j)=>i===j?v:s));
 const num=(i:number)=>/^\d+(?:[.,]\d{1,2})?$/.test(x[i].trim())?Number(x[i].replace(",",".")):NaN;
 const fmt=(n:number,d=2)=>n.toLocaleString(lang==="en"?"en-GB":"hr-HR",{minimumFractionDigits:d,maximumFractionDigits:d});
 const input=(i:number,label:string,type="decimal")=><label className="field"><span>{label}</span><input type={type==="decimal"?"text":type} inputMode={type==="decimal"?"decimal":undefined} value={x[i]} onChange={e=>update(i,e.target.value)}/></label>;
 const currency=(i:number)=><label className="field"><span>{t("Valuta","Currency")}</span><select value={x[i]} onChange={e=>update(i,e.target.value)}>{["KM","EUR","RSD","USD","CHF"].map(c=><option key={c}>{c}</option>)}</select></label>;
 const check=(i:number,label:string)=><label className="check"><input type="checkbox" checked={x[i]==="1"} onChange={e=>update(i,e.target.checked?"1":"0")}/>{label}</label>;
 let fields,rows:string[][]=[],hint="";
 if(slug==="kalkulator-pdv"){
 const inc=x[3]==="1", r=vat(num(0),num(1),inc);
 fields=<><div className="form-grid">{input(0,inc?t("Cijena s PDV-om","Gross price"):t("Cijena bez PDV-a","Net price"))}{input(1,t("Stopa PDV-a (%)","VAT rate (%)"))}{currency(2)}</div>{check(3,t("PDV je već uključen u cijenu","Price includes VAT"))}</>;
 if(r){const values=r.map(n=>fmt(n)+" "+x[2]);rows=[[inc?t("Bez PDV-a","Net"):t("S PDV-om","Gross"),values[inc?0:2]],["PDV / VAT",values[1]],[inc?t("S PDV-om","Gross"):t("Bez PDV-a","Net"),values[inc?2:0]]];}
 hint=t("Unesi iznos od 0 do milijarde i stopu od 0 do 100, do dvije decimale.","Enter 0–1 billion and a rate of 0–100 with up to two decimal places.");
 }else if(slug==="kalkulator-radnih-sati"){
 const m=shift(x[0],x[1],num(2)),pay=num(3);
 fields=<div className="form-grid">{input(0,t("Početak","Start"),"time")}{input(1,t("Kraj","End"),"time")}{input(2,t("Neplaćena pauza (min)","Unpaid break (min)"))}{input(3,t("Satnica","Hourly rate"))}{currency(4)}</div>;
 if(m!==null&&pay>=0&&pay<=1e6)rows=[[t("Radno vrijeme","Time worked"),Math.floor(m/60)+" h "+m%60+" min"],[t("Sati decimalno","Decimal hours"),fmt(m/60)],[t("Iznos po satnici","Base earnings"),fmt(m*pay/60)+" "+x[4]]];
 hint=t("Provjeri vrijeme i satnicu. Pauza mora biti kraća od smjene i u cijelim minutama.","Check times and rate. Use whole minutes for a break shorter than your shift.");
 }else if(slug==="kalkulator-godisnjeg-odmora"){
 const r=leave(x[0],x[1],x[2],x[3]==="1");
 fields=<><div className="form-grid">{input(0,t("Prvi dan","First day"),"date")}{input(1,t("Zadnji dan","Last day"),"date")}</div><div style={{marginTop:16}}>{input(2,t("Dodatni neradni dani, npr. 2027-01-06, 2027-01-07","Extra days off, e.g. 2027-01-06, 2027-01-07"),"text")}</div>{check(3,t("Radim subotom","I work Saturdays"))}</>;
 if(r)rows=[[t("Dani odmora za korištenje","Leave days needed"),String(r[0])],[t("Kalendarski dani","Calendar days"),String(r[1])],[t("Neradni dani","Days off"),String(r[2])]];
 hint=t("Provjeri redoslijed datuma i format YYYY-MM-DD. Najviše 3660 dana.","Check dates and YYYY-MM-DD format. Maximum 3660 days.");
 }else{
 const n=bmi(num(0),num(1));
 fields=<div className="form-grid">{input(0,t("Masa (kg)","Weight (kg)"))}{input(1,t("Visina (cm)","Height (cm)"))}</div>;
 if(n!==null)rows=[["BMI",fmt(n,1)+" kg/m²"]];
 hint=t("Provjeri masu (1–1000 kg) i visinu (30–300 cm).","Check weight (1–1000 kg) and height (30–300 cm).");
 }
 return <>{fields}<div aria-live="polite">{rows.length?<div className="results"><div className="result-main"><span>{rows[0][0]}</span><strong>{rows[0][1]}</strong></div>{rows.length>1&&<div className="result-grid">{rows.slice(1).map(([k,v])=><div key={k}><span>{k}</span><strong style={{overflowWrap:"anywhere"}}>{v}</strong></div>)}</div>}</div>:<p className="error">{hint}</p>}</div><button style={{marginTop:18}} className="secondary" onClick={()=>set(defaults[slug])}>{t("Vrati početne vrijednosti","Reset")}</button></>;
}

import {guides} from "@/lib/guides";
export function Guide({slug}:{slug:string}){
 const {lang,tr}=usePrefs();
 const i=lang==="en"?1:0;
 if(!guides[slug])return null;
 return <article className="help" style={{marginTop:24}}>{guides[slug].map((p,j)=><section key={p[0]} style={{marginTop:j?22:0}}><h2>{p[i]}</h2><p>{p[2+i]}</p></section>)}
 {slug==="bmi-kalkulator"&&<a style={{textDecoration:"underline"}} href="https://www.cdc.gov/bmi/adult-calculator/">{tr("Izvor i dodatne informacije","Source and further reading")} · CDC</a>}</article>
}
