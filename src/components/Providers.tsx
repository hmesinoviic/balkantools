"use client";
import {createContext,useContext,useEffect,useState, type ReactNode} from "react";
import type {Lang} from "@/lib/tools";
type Context = {lang:Lang; setLang:(l:Lang)=>void; dark:boolean; toggle:()=>void; tr:(bs:string,en:string)=>string};
const Preferences=createContext<Context>({lang:"bs",setLang:()=>{},dark:false,toggle:()=>{},tr:(b)=>b});
export const usePrefs=()=>useContext(Preferences);
export function Providers({children}:{children:ReactNode}){
 const [lang,setLangState]=useState<Lang>("bs");const [dark,setDark]=useState(false);
 useEffect(()=>{try{const l=localStorage.getItem("bt-lang");if(l==="en"||l==="bs"){setLangState(l);document.documentElement.lang=l==="bs"?"hr":"en"}const t=localStorage.getItem("bt-theme");const d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;setDark(d);document.documentElement.classList.toggle("dark",d)}catch{}},[]);
 function setLang(l:Lang){setLangState(l);document.documentElement.lang=l==="bs"?"hr":"en";try{localStorage.setItem("bt-lang",l)}catch{}}
 function toggle(){const d=!dark;setDark(d);document.documentElement.classList.toggle("dark",d);try{localStorage.setItem("bt-theme",d?"dark":"light")}catch{}}
 return <Preferences.Provider value={{lang,setLang,dark,toggle,tr:(b,e)=>lang==="bs"?b:e}}>{children}</Preferences.Provider>
}
