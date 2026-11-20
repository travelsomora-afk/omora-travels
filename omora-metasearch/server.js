const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { searchApprovedProvider } = require('./src/provider');
const PORT = Number(process.env.PORT || 3000);
const DEMO_MODE = (process.env.DEMO_MODE || 'true').toLowerCase() === 'true';
const PUBLIC = path.join(__dirname, 'public');
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8'};
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));}
function body(req){return new Promise((resolve,reject)=>{let s='';req.on('data',c=>{s+=c;if(s.length>15000){reject(Error('Request too large'));req.destroy();}});req.on('end',()=>{try{resolve(JSON.parse(s||'{}'));}catch{reject(Error('Invalid JSON'));}});req.on('error',reject);});}
function demoOffers(from,to,date){return [
{id:'demo-1',provider:'Demo booking site A',airline:'Sample Air',flightNumber:'SA 101',depart:'06:20',arrive:'08:55',duration:'2h 35m',stops:0,price:4899,currency:'INR'},
{id:'demo-2',provider:'Demo booking site B',airline:'Example Airways',flightNumber:'EA 204',depart:'09:10',arrive:'12:00',duration:'2h 50m',stops:0,price:5275,currency:'INR'},
{id:'demo-3',provider:'Demo booking site C',airline:'Sample Air',flightNumber:'SA 308',depart:'14:30',arrive:'18:05',duration:'3h 35m',stops:1,price:4610,currency:'INR'}
].sort((a,b)=>a.price-b.price).map((x,i)=>({...x,route:`${from} → ${to}`,date,offerId:`demo-${Date.now()}-${i}`,bookingUrl:null,isDemo:true,priceDisclaimer:'Illustrative demo price — not live, not bookable'}));}
async function handler(req,res){const u=new URL(req.url,`http://${req.headers.host||'localhost'}`);
 if(req.method==='GET'&&u.pathname==='/api/health')return json(res,200,{ok:true,mode:DEMO_MODE?'demo':'live-provider-required'});
 if(req.method==='POST'&&u.pathname==='/api/search'){
  let b;try{b=await body(req);}catch(e){return json(res,400,{error:e.message});}
  const origin=String(b.origin||'').trim().toUpperCase(),destination=String(b.destination||'').trim().toUpperCase(),date=String(b.date||''),passengers=Number(b.passengers||1),tripType=b.tripType==='return'?'return':'oneway';
  if(!/^[A-Z]{3}$/.test(origin)||!/^[A-Z]{3}$/.test(destination))return json(res,400,{error:'Enter valid 3-letter airport codes, e.g. BLR and DEL.'});
  if(origin===destination)return json(res,400,{error:'Origin and destination must be different.'});
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||date<new Date().toISOString().slice(0,10))return json(res,400,{error:'Choose a valid future departure date.'});
  if(!Number.isInteger(passengers)||passengers<1||passengers>9)return json(res,400,{error:'Passengers must be between 1 and 9.'});
  if(DEMO_MODE)return json(res,200,{mode:'demo',search:{origin,destination,date,passengers,tripType},offers:demoOffers(origin,destination,date)});
  try{const offers=await searchApprovedProvider({origin,destination,date,passengers,tripType});return json(res,200,{mode:'live',search:{origin,destination,date,passengers,tripType},offers});}
  catch(e){return json(res,503,{error:'Live flight search is not connected yet. Omora needs an approved provider account and API credentials before displaying real fares.',detail:process.env.NODE_ENV==='development'?e.message:undefined});}
 }
 let pathname=decodeURIComponent(u.pathname);if(pathname==='/')pathname='/index.html';const file=path.resolve(PUBLIC,'.'+pathname);if(!file.startsWith(PUBLIC+path.sep))return json(res,403,{error:'Forbidden'});
 fs.readFile(file,(err,data)=>{if(err)return json(res,404,{error:'Not found'});res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});res.end(data);});
}
http.createServer((req,res)=>handler(req,res).catch(()=>json(res,500,{error:'Unexpected server error.'}))).listen(PORT,()=>console.log(`Omora Travels: http://localhost:${PORT} (${DEMO_MODE?'DEMO':'LIVE CONFIG'})`));
