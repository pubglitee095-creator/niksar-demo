'use strict';
// A portable demo profile, never a server authorization decision.
const DemoAccess=(()=>{
 const utf8=new TextEncoder();
 const normalize=s=>s.trim().normalize('NFKC').toLowerCase();
 const roles=['Продавец','Кладовщик','Администратор'];
 async function derive(login,password,salt){
  const material=await crypto.subtle.importKey('raw',utf8.encode(JSON.stringify([normalize(login),password])), 'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 async function create(profile,password){
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await derive(profile.login,password,salt);
  const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,utf8.encode(JSON.stringify(profile)));
  return btoa(String.fromCharCode(...salt,...iv,...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 }
 async function open(token,login,password){
  if(!/^[A-Za-z0-9_-]{60,3500}$/.test(token))throw Error();
  const data=Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  const key=await derive(login,password,data.slice(0,16));
  const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(16,28)},key,data.slice(28));
  const p=JSON.parse(new TextDecoder().decode(bytes));
  if(!roles.includes(p.role)||typeof p.name!=='string'||typeof p.store!=='string'||!/^([a-f0-9-]{36})$/.test(p.uid)||p.login!==normalize(login))throw Error();
  return {uid:p.uid,login:p.login,name:p.name,role:p.role,store:p.store,finance:p.finance===true}
 }
 return {normalize,create,open,roles}
})();
