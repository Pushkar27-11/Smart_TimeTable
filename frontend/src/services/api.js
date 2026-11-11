const API=import.meta.env.VITE_API_BASE_URL||'http://localhost:8000/api';
const delay=(data)=>new Promise(resolve=>setTimeout(()=>resolve(structuredClone(data)),350));
export async function request(path,{mock,method='GET',body}={}) { if(import.meta.env.VITE_USE_MOCKS!=='false') return delay(typeof mock==='function'?mock():mock); const res=await fetch(`${API}${path}`,{method,headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined}); if(!res.ok) throw new Error(`Request failed: ${res.status}`); return res.json(); }
