import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {tools,toolHref} from "@/lib/tools";
import ToolScreen from "@/components/ToolScreen";
export const dynamicParams=false;
export function generateStaticParams(){return tools.map(t=>({slug:t.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const t=tools.find(t=>t.slug===slug);if(!t)return {};return {title:t.title.bs,description:t.desc.bs+" "+t.guide.bs,alternates:{canonical:toolHref(t.slug)},openGraph:{title:t.title.bs+" | BalkanTools",description:t.desc.bs,url:toolHref(t.slug),images:["/og.png"]}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=tools.find(t=>t.slug===slug);if(!t)notFound();return <ToolScreen tool={t}/>}
