import{VERSIA,type Stan}from'./sym.ts';
const K='tumannyi-lis';
export const zberezhy=(s:Stan)=>{try{localStorage.setItem(K,JSON.stringify(s));return true}catch{return false}};
export const chytay=():Stan|null=>{try{return perevir(localStorage.getItem(K)||'')}catch{return null}};
export const stery=()=>{try{localStorage.removeItem(K)}catch{}};
export const perevir=(t:string):Stan|null=>{try{const s=JSON.parse(t) as Stan;return s&&s.v===VERSIA&&Array.isArray(s.bud)&&Array.isArray(s.kult)&&typeof s.t==='number'&&!!s.res&&!!s.geroi?s:null}catch{return null}};
const b64=(t:string)=>btoa(String.fromCharCode(...new TextEncoder().encode(t)));
export const kod=(s:Stan)=>b64(JSON.stringify(s));
export const zKodu=(k:string)=>{try{return perevir(new TextDecoder().decode(Uint8Array.from(atob(k.replace(/\s/g,'')),c=>c.charCodeAt(0))))}catch{return null}};
