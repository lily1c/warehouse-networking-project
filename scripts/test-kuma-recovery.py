import subprocess,json,time, pathlib,sys
root=pathlib.Path.home()/'warehouse'
creds=pathlib.Path.home()/'.config/warehouse-lab/credentials.json'
p=subprocess.Popen(['sudo','docker','exec','-i','monitoring-kuma-1','node','/tmp/kuma-observe.cjs'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
p.stdin.write(creds.read_text());p.stdin.close()
phase='baseline';result=[]
def record(x):
 x['observed_utc']=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime());result.append(x);print(json.dumps(x),flush=True)
try:
 for line in p.stdout:
  h=json.loads(line);record({'phase':phase,'heartbeat':h})
  if phase=='baseline' and h['status']==1:
   subprocess.run(['sudo','systemctl','stop','nginx'],check=True);t=time.monotonic();phase='down';record({'action':'nginx stopped'})
  elif phase=='down' and h['status']==0:
   elapsed=time.monotonic()-t;record({'down_seconds':round(elapsed,3)});assert elapsed<=120
   with (root/'evidence/kuma-recovery-playbook.txt').open('w') as f:subprocess.run(['ansible-playbook','-i','localhost,','automation/deploy.yml'],cwd=root,stdout=f,stderr=subprocess.STDOUT,check=True)
   t=time.monotonic();phase='up';record({'action':'Ansible restored Nginx'})
  elif phase=='up' and h['status']==1:
   elapsed=time.monotonic()-t;record({'up_seconds':round(elapsed,3),'passed':elapsed<=120});assert elapsed<=120;break
 else:raise RuntimeError('Kuma observer ended before recovery')
finally:
 p.terminate();subprocess.run(['sudo','systemctl','start','nginx'],check=True)
 (root/'evidence/kuma-recovery.json').write_text(json.dumps(result,indent=2)+'\n')
