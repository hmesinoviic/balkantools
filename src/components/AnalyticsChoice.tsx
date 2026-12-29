"use client";
import {useEffect,useState,type ReactNode} from "react";
import {usePrefs} from "./Providers";
export default function AnalyticsChoice({children}:{children:ReactNode}){
 const {tr:t}=usePrefs();
 const [choice,setChoice]=useState("loading");
 const [edit,setEdit]=useState(false);
 useEffect(()=>{try{setChoice(localStorage.getItem("bt-stats-v1")||"")}catch{setChoice("")}},[]);
 function save(v:string){
  try{localStorage.setItem("bt-stats-v1",v)}catch{}
  if(choice==="yes"&&v==="no"){location.reload();return}
  setChoice(v);setEdit(false);
 }
 return <div className="wrap" style={{paddingBlock:16}}>
 {choice==="yes"&&children}
 {choice!=="loading"&&(edit||!choice?<section className="help" aria-label={t("Analitika","Analytics")}>
 <h2>{t("Dopusti mjerenje posjeta?","Allow visit measurement?")}</h2>
 <p>{t("Google Analytics i MetricFlow pomažu nam razumjeti koje alate ljudi koriste. Izbor možeš promijeniti u podnožju. Postavke oglasa su odvojene.","Google Analytics and MetricFlow help us understand which tools people use. Change your choice in the footer. Ad settings are separate.")} <a href="/privatnost/" style={{textDecoration:"underline"}}>{t("Privatnost","Privacy")}</a></p>
 <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:12}}><button className="secondary" onClick={()=>save("no")}>{t("Odbij","Decline")}</button><button className="secondary" onClick={()=>save("yes")}>{t("Dopusti","Allow")}</button></div>
 </section>:<button className="secondary" onClick={()=>setEdit(true)}>{t("Postavke analitike","Analytics settings")}</button>)}
 </div>
}
