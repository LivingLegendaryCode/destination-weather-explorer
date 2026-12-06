import {createApp} from './app.js';
const mode=process.env.EXPLORER_MODE||'demo';
createApp({mode,key:process.env.RAPIDAPI_KEY}).listen(Number(process.env.PORT||3001),'127.0.0.1',()=>console.log(`Destination explorer (${mode}): http://127.0.0.1:${process.env.PORT||3001}`));
