const fs=require('fs');
const {io}=require('/app/node_modules/socket.io-client');
const cred=JSON.parse(fs.readFileSync(0,'utf8'));
const socket=io('http://127.0.0.1:3001',{transports:['websocket'],reconnection:false});
const call=(event,...args)=>new Promise((resolve,reject)=>socket.timeout(20000).emit(event,...args,(err,res)=>{if(err)reject(err);else if(!res.ok)reject(Error(event+': '+res.msg));else resolve(res);}));
const timeout=setTimeout(()=>{console.error('setup timeout');process.exit(1)},60000);
socket.on('connect',async()=>{try{await new Promise(r=>setTimeout(r,1000));
 try{await call('setup',cred.username,cred.kuma_password);console.log('Account initialized')}catch(e){if(!e.message.includes('initialized'))throw e;}
 await call('login',{username:cred.username,password:cred.kuma_password,token:''});
 const r=await call('add',{type:'http',name:'Warehouse inventory',url:'http://127.0.0.1:80/',method:'GET',interval:60,retryInterval:60,maxretries:0,timeout:10,active:true,accepted_statuscodes:['200-299'],notificationIDList:{},conditions:[],kafkaProducerBrokers:[],kafkaProducerSaslOptions:{},rabbitmqNodes:[],maxredirects:10,ignoreTls:false,upsideDown:false,resendInterval:0});
 console.log(JSON.stringify({configured:true,monitorID:r.monitorID,interval:60,maxretries:0}));socket.close();clearTimeout(timeout);
}catch(e){console.error(e.message);process.exit(1)}});
