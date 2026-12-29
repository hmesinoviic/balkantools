import {Calculator,Car,Fuel,Landmark,FileText,Image, QrCode, GraduationCap, CalendarDays, Percent, Wallet, Banknote, FileUser, AlignLeft, Ruler, Plane} from "lucide-react";
const icons={calculator:Calculator,car:Car,fuel:Fuel,landmark:Landmark,file:FileText,image:Image,qr:QrCode,graduation:GraduationCap,calendar:CalendarDays,percent:Percent,wallet:Wallet,banknote:Banknote,cv:FileUser,text:AlignLeft,ruler:Ruler,travel:Plane};
export function ToolIcon({name,size=24}:{name:string,size?:number}){const Icon=icons[name as keyof typeof icons]||Calculator;return <Icon size={size} strokeWidth={1.9}/>}
