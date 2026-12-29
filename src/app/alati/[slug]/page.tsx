import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {tools,toolHref} from "@/lib/tools";
import {seo} from "@/lib/toolSeo";
import ToolScreen from "@/components/ToolScreen";
export const dynamicParams=false;
export function generateStaticParams(){return tools.map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const t=tools.find(t=>t.slug===slug);if(!t)return {};const title=seo[slug]?.title ?? t.title.bs; const description=t.desc.bs+" "+(seo[slug]?.summary ?? t.guide.bs); return {title,description,alternates:{canonical:toolHref(t.slug)},openGraph:{title:title+" | BalkanTools",description,url:toolHref(t.slug),images:["/og.png"]}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=tools.find(t=>t.slug===slug);if(!t)notFound();return <ToolScreen tool={t}/>}
