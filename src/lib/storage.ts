import type {Account} from '../types'; const KEY='token-dashboard-accounts';
export const loadAccounts=():Account[]=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x.filter(a=>a?.id&&a?.name&&a?.cookie):[]}catch{return[]}};
export const saveAccounts=(a:Account[])=>localStorage.setItem(KEY,JSON.stringify(a)); export const clearAccounts=()=>localStorage.removeItem(KEY);
export const encodeAccounts=(accounts:Account[])=>JSON.stringify({version:1,exportedAt:new Date().toISOString(),accounts},null,2);
const valid=(value:any):value is Account=>typeof value?.id==='string'&&typeof value?.name==='string'&&typeof value?.cookie==='string'&&typeof value?.color==='string'&&value.id.trim()!==''&&value.name.trim()!==''&&value.cookie.trim()!=='';
export const decodeAccounts=(content:string):Account[]=>{try{const value=JSON.parse(content),accounts=Array.isArray(value)?value:value?.accounts;return Array.isArray(accounts)?accounts.filter(valid):[]}catch{return[]}};
export const mergeAccounts=(current:Account[],incoming:Account[])=>{const imported=new Map(incoming.map(a=>[a.id,a]));return [...current.map(a=>imported.get(a.id)??a),...incoming.filter(a=>!current.some(c=>c.id===a.id))]};
export const clearAccountsIfConfirmed=(accounts:Account[],confirm:()=>boolean):Account[]|false=>confirm()?[]:false;
