import {photoUrl} from './photo-url';
import {services as original} from './catalog';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export type Service=[string,number,string,number];export type Promotion={id:string;title:string;description:string;price:number|null};
async function read<T>(query:string):Promise<T>{if(!url||!key)throw Error('Missing configuration');const r=await fetch(url+'/rest/v1/'+query,{headers:{apikey:key},cache:'no-store',signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('Catalog unavailable');return r.json()}
export async function publicData(){
  const [servicesResult,promotionsResult]=await Promise.allSettled([
    read<{name:string;price:number;description:string;sort_order:number}[]>('services?select=name,price,description,sort_order&active=eq.true&order=sort_order.asc,name.asc'),
    read<Promotion[]>('promotions?select=id,title,description,price&active=eq.true')
  ]);
  const aliases:Record<string,string>={'Gel Polish':'Esmaltado en gel','Sistema acrílico':'Acrílico','Sof gel':'Soft Gel'};
  const services:Service[]=servicesResult.status==='fulfilled'
    ?servicesResult.value.map(x=>{const old=original.find(v=>v[0]===(aliases[x.name]||x.name));return [x.name,Number(x.price),x.description||old?.[2]||'',old?.[3]??0]})
    :original.map(([name,price,description,index])=>[name,price,description,index]);
  return {services,promotions:promotionsResult.status==='fulfilled'?promotionsResult.value:[],unavailable:servicesResult.status==='rejected'};
}
export async function publicGallery(){try{const r=await read<{image_path:string;title:string;category:string}[]>('gallery?select=image_path,title,category&active=eq.true&order=sort_order.asc,id.asc');return r.flatMap(x=>{const src=photoUrl(x.image_path);return src?[{src,title:x.title,category:x.category}]:[]})}catch{return null}}