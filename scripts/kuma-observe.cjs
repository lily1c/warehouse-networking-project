const fs=require('fs');const {io}=require('/app/node_modules/socket.io-client');
const c=JSON.parse(fs.readFileSync(0,'utf8'));const s=io('http://127.0.0.1:3001',{transports:['websocket'],reconnection:false});
s.on('heartbeat',h=>{if(h.monitorID===1)console.log(JSON.stringify({observed:new Date().toISOString(),status:h.status,time:h.time}));});
s.on('connect',()=>setTimeout(()=>s.emit('login',{username:c.username,password:c.kuma_password,token:''},r=>{if(!r.ok){console.error(r.msg);process.exit(1)}}),1000));
setTimeout(()=>process.exit(1),250000);
