import express from 'express';
import axios from 'axios';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
export function validate(location,date){
 if(typeof location!=='string'||!location.trim()||location.trim().length>100)throw Error('Enter a location with 1–100 characters.');
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date>new Date().toISOString().slice(0,10))throw Error('Choose a valid date today or earlier.');
 return {location:location.trim(),date};
}
export function createApp({mode='demo',key='',http=axios}={}){
 const app=express();app.disable('x-powered-by');
 const live=mode==='live';
 app.get('/api/weather',async(req,res)=>{
  let input;try{input=validate(req.query.location,req.query.date);}catch(e){return res.status(400).json({error:e.message});}
  if(!live)return res.json({...input,mode:'demo',averageF:76,minimumF:68,maximumF:84,condition:'Partly cloudy',notice:'Illustrative sample data, not actual weather for this location or date.'});
  if(!key)return res.status(503).json({error:'Live mode needs a server-side RAPIDAPI_KEY.'});
  try{const {data}=await http.get('https://weatherapi-com.p.rapidapi.com/history.json',{params:{q:input.location,dt:input.date,lang:'en'},headers:{'X-RapidAPI-Key':key,'X-RapidAPI-Host':'weatherapi-com.p.rapidapi.com'},timeout:10000});const day=data?.forecast?.forecastday?.[0]?.day;if(!day||!Number.isFinite(day.avgtemp_f))throw Error('No weather data');res.json({...input,location:data.location?.name||input.location,mode:'live',averageF:day.avgtemp_f,minimumF:day.mintemp_f,maximumF:day.maxtemp_f,condition:day.condition?.text||'Unavailable',notice:'Historical weather from WeatherAPI via RapidAPI.'});}catch{res.status(502).json({error:'Weather provider unavailable or this date is outside your plan. Try another search.'});}
 });
 app.get('/api/photo',async(req,res)=>{
  let location;try{location=validate(req.query.location,'2000-01-01').location;}catch(e){return res.status(400).json({error:e.message});}
  if(!live)return res.sendFile(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public/destination-demo.svg'));
  if(!key)return res.status(503).json({error:'Live photo mode is not configured.'});
  try{const headers={'X-RapidAPI-Key':key,'X-RapidAPI-Host':'google-maps-search1.p.rapidapi.com'};const {data}=await http.get('https://google-maps-search1.p.rapidapi.com/search',{params:{query:location,limit:1},headers,timeout:10000});const reference=data?.results?.[0]?.photos?.[0]?.photo_reference;if(!reference)return res.status(404).json({error:'No destination photo found.'});const photo=await http.get('https://google-map-places.p.rapidapi.com/maps/api/place/photo',{params:{photo_reference:reference,maxwidth:800},headers:{'X-RapidAPI-Key':key,'X-RapidAPI-Host':'google-map-places.p.rapidapi.com'},responseType:'arraybuffer',timeout:10000,maxContentLength:5*1024*1024});const type=photo.headers['content-type']||'';if(!/^image\/(jpeg|png|webp)(;|$)/i.test(type))throw Error('No image returned');res.set('Content-Type',type).send(Buffer.from(photo.data));}catch{res.status(502).json({error:'Photo provider unavailable. Weather results may still be available.'});}
 });
 app.get('/api/health',(req,res)=>res.json({status:'ok',mode:live?'live':'demo'}));
 app.use(express.static(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist')));
 app.get('*',(req,res)=>res.sendFile(path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist/index.html')));
 return app;
}
