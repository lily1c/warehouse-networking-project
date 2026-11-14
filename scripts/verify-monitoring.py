import urllib.request,urllib.parse,json,pathlib,base64,time,subprocess
root=pathlib.Path.home()/'warehouse';c=json.loads((pathlib.Path.home()/'.config/warehouse-lab/credentials.json').read_text())
def request(url,data=None,auth=None,method=None):
 headers={'Content-Type':'application/json'}
 if auth:headers['Authorization']='Basic '+base64.b64encode(auth.encode()).decode()
 r=urllib.request.Request(url,data=json.dumps(data).encode() if data else None,headers=headers,method=method)
 return json.load(urllib.request.urlopen(r,timeout=10))
base='http://127.0.0.1:3000'
try:request(base+'/api/user/password',{'oldPassword':'admin','newPassword':c['grafana_password'],'confirmNew':c['grafana_password']},'admin:admin','PUT')
except Exception:
 request(base+'/api/user',auth='admin:'+c['grafana_password'])
auth='admin:'+c['grafana_password'];result={'grafana_health':request(base+'/api/health'),'dashboard':request(base+'/api/dashboards/uid/warehouse-linux',auth=auth)['dashboard']['title'],'datasources':request(base+'/api/datasources',auth=auth),'samples':[]}
exprs=['100 * (1 - avg(rate(node_cpu_seconds_total{mode="idle"}[1m])))','node_memory_MemAvailable_bytes','sum(node_network_receive_bytes_total{device!="lo"})']
for i in range(2):
 sample={'observed_utc':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())}
 for expr in exprs:
  x=request(base+'/api/datasources/proxy/uid/warehouse-prometheus/api/v1/query?'+urllib.parse.urlencode({'query':expr}),auth=auth)
  assert x['status']=='success' and x['data']['result'],x
  sample[expr]=x['data']['result']
 result['samples'].append(sample)
 if i==0:
  subprocess.run(['curl','-fsS','http://127.0.0.1/'],stdout=subprocess.DEVNULL,check=True)
  time.sleep(20)
result['targets']=request('http://127.0.0.1:9090/api/v1/targets')['data']['activeTargets'];assert all(t['health']=='up' for t in result['targets'])
result['passed']=True
(root/'evidence/monitoring-verification.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({'passed':True,'dashboard':result['dashboard'],'targets_up':len(result['targets'])}))
