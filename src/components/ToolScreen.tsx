"use client";
import {seo} from "@/lib/toolSeo";
import Link from "next/link";
import {ArrowLeft,ArrowUpRight,Info} from "lucide-react";
import {tools,toolHref,categories,type Tool} from "@/lib/tools";
import {usePrefs} from "./Providers";
import {ToolIcon} from "./Icons";
import CalculatorTools from "./CalculatorTools";
import {ExtraTools,Guide} from "./ExtraTools";
import {guides} from "@/lib/guides";
import FileTools from "./FileTools";
export default function ToolScreen({tool}:{tool:Tool}){const {lang,tr}=usePrefs();const entry=seo[tool.slug]; const related=entry ? entry.related.flatMap(slug=>tools.filter(t=>t.slug===slug)) : tools.filter(t=>t.category===tool.category&&t.slug!==tool.slug).slice(0,3);
return <main className="wrap detail"><Link className="back" href="/#alati"><ArrowLeft size={17}/>{tr("Svi alati","All tools")}</Link><div className="detail-head"><span className={"tool-icon large "+tool.category}><ToolIcon name={tool.icon} size={32}/></span><div><span className="category-text">{categories[tool.category][lang]}</span><h1>{tool.title[lang]}</h1><p>{tool.desc[lang]}</p></div></div><div className="detail-grid"><section className="workspace" aria-label={tool.title[lang]}>{["qr-generator","pdf-alati","kompresor-slika","cv-generator"].includes(tool.slug)?<FileTools slug={tool.slug}/>:guides[tool.slug]?<ExtraTools slug={tool.slug}/>:<CalculatorTools slug={tool.slug}/>}</section><aside><div className="help"><h2><Info size={19}/>{tr("Kako koristiti alat","How to use")}</h2><p>{tool.guide[lang]}</p></div>{entry && <div className="help"><h2>{tr("Primjer","Example")}</h2><p>{entry[lang]}</p></div>}{related.length>0&&<div className="help"><h2>{tr("Slični alati","Related tools")}</h2>{related.map(t=><Link className="related" href={toolHref(t.slug)} key={t.slug}><ToolIcon name={t.icon} size={19}/><span>{t.title[lang]}</span><ArrowUpRight size={15}/></Link>)}</div>}</aside></div><Guide slug={tool.slug}/></main>}
