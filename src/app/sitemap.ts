import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import {tools,toolHref} from "@/lib/tools";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return [{url:SITE_URL+"/"},...tools.map(t=>({url:SITE_URL+toolHref(t.slug)})),...["privatnost","uslovi","kontakt"].map(s=>({url:SITE_URL+"/"+s+"/"}))]}
