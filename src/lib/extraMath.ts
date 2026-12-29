export function vat(amount:number,rate:number,included:boolean){
 if(!Number.isFinite(amount+rate)||amount<0||amount>1e9||rate<0||rate>100)return null;
 const cents=Math.round(amount*100);
 const base=included?Math.round(cents*100/(100+rate)):cents;
 const total=included?cents:cents+Math.round(cents*rate/100);
 return [base/100,(total-base)/100,total/100];
}
export function shift(start:string,end:string,pause:number){
 const minutes=(s:string)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?+s.slice(0,2)*60+(+s.slice(3)):NaN;
 const span=(minutes(end)-minutes(start)+1440)%1440;
 return span>0&&Number.isInteger(pause)&&pause>=0&&pause<span?span-pause:null;
}
export function leave(start:string,end:string,skip:string,saturday:boolean){
 const day=(s:string)=>{
  if(!/^[1-9]\d{3}-\d\d-\d\d$/.test(s))return NaN;
  const n=Date.parse(s+'T00:00:00Z');
  return Number.isFinite(n)&&new Date(n).toISOString().startsWith(s)?n/86400000:NaN;
 };
 const a=day(start),b=day(end),omit=new Set(skip.split(/[,;\s]+/).filter(Boolean).map(day));
 if(!Number.isFinite(a+b)||b<a||b-a>=3660||omit.has(NaN))return null;
 let work=0;
 for(let i=a;i<=b;i++){
  const d=new Date(i*86400000).getUTCDay();
  if(d!==0&&(saturday||d!==6)&&!omit.has(i))work++;
 }
 return [work,b-a+1,b-a+1-work];
}
export function bmi(kg:number,cm:number){
 return kg>=1&&kg<=1000&&cm>=30&&cm<=300?kg/((cm/100)**2):null;
}
