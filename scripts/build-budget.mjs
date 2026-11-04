import fs from 'node:fs/promises';
import { Workbook, SpreadsheetFile } from '@oai/artifact-tool';
const out = 'outputs/networking-budget';
await fs.mkdir(out,{recursive:true});
const wb=Workbook.create();
const summary=wb.worksheets.add('Budget');
const detail=wb.worksheets.add('Materials');
const coverage=wb.worksheets.add('Requirements');
const log=wb.worksheets.add('Activity Log');
const money='$#,##0.00;($#,##0.00);$0.00';
function setup(s,range,widths){s.showGridLines=false;s.getRange(range).format.font={name:'Arial',size:11};s.getRange(range).format.rowHeight=25;s.getRange(range).format.verticalAlignment='center';for(const [c,w]of Object.entries(widths))s.getRange(`${c}:${c}`).format.columnWidth=w;}
function heading(s,row,last){const r=s.getRange(`A${row}:${last}${row}`);r.format.fill='#253C58';r.format.font={bold:true,color:'#FFFFFF'};r.format.wrapText=true;r.format.rowHeight=38;}
function cell(s,a,v){s.getRange(a).values=[[v]];}
setup(summary,'A1:E35',{A:38,B:23,C:23,D:24,E:72});
cell(summary,'A2','Warehouse implementation budget');summary.getRange('A2').format.font={size:16,bold:true};
cell(summary,'A3','Assol Abasova | Option B | USD | November 4, 2026');
summary.getRange('A5:B8').values=[['Planning inputs','Value'],['Baseline budget ceiling',0],['Additional budget rate',0.25],['Budget basis','New cash outlay only']];heading(summary,5,'B');summary.getRange('B6:B7').format.font={color:'#0000FF'};summary.getRange('B6').setNumberFormat(money);summary.getRange('B7').setNumberFormat('0%');
summary.getRange('A10:E10').values=[['Metric','Selected baseline','Minimum cost','25% additional','Explanation']];heading(summary,10,'E');
summary.getRange('A11:A15').values=[['Available budget'],['Predicted new cash cost'],['Unallocated budget'],['Actual cost'],['Requirement coverage']];
summary.getRange('B11:D11').formulas=[['=$B$6','=$B$6','=$B$6*(1+$B$7)']];
summary.getRange('B12:D12').formulas=[["='Materials'!G30","='Materials'!G30","='Materials'!G30"]];
summary.getRange('B13:D13').formulas=[['=B11-B12','=C11-C12','=D11-D12']];
summary.getRange('B14:D14').values=[['Not reported','Not reported','Not reported']];
summary.getRange('B15:D15').values=[['FR01–FR06 planned','FR01–FR06 planned','FR01–FR06 planned']];
summary.getRange('B11:D13').setNumberFormat(money);
summary.getRange('E11:E15').values=[['$0 × 1.25 = $0. No extra purchase is funded.'],['Existing hardware, free software, and simulated equipment.'],['No reserve or purchase allowance is created.'],['Receipts and spending records were not supplied.'],['Coverage is by design; acceptance tests remain pending.']];
summary.getRange('A18:B18').values=[['Configuration','Implementation and tradeoffs']];heading(summary,18,'B');
const descriptions=[
['Selected baseline','Packet Tracer topology plus one ARM64 Linux VM: 2 vCPU, 3 GB RAM, 20 GB expanding disk. Includes Nginx, Ansible, Kuma, Prometheus, node exporter, Grafana, Python, and Git.'],
['Minimum cost configuration','Reuse the same Mac and all mandatory software. Close Packet Tracer during VM work and start monitoring in stages. Preserve FR01–FR06. Omit optional FR07–FR08. Cash savings versus baseline: $0; lower concurrent resource demand.'],
['25% additional budget','Additional dollars = $0 × 25% = $0. Retain the selected configuration. Improve documentation, repeat tests, and use Git history without purchases. These actions require student time and do not add host storage or RAM.'],
['Resource constraint','Host check on November 4: approximately 3.3 GiB free. The 20 GB expanding VM disk is a maximum allocation, not free host capacity. Reclaim sufficient storage or use an already owned suitable drive before VM installation. No files have been deleted.'],
['Unfunded storage option','Samsung T7 1 TB (MU-PC1T0T/AM): listed $274.99 before tax/shipping. Vendor page showed delivery and pickup unavailable. Reference only; not included in any total or presented as a purchasable quote.'],
['Cost exclusions','Historical laptop purchase, existing Internet, incremental electricity, depreciation, and student labor are excluded from new cash totals. Usage, hours, rates, and receipts are unknown. Exclusion does not mean these resources have no economic cost.'],
['Acceptance status','The final SRS describes a teaching prototype with separate simulation and service labs. No physical warehouse installation, barcode hardware, database, paid cloud hosting, automatic recovery, or production uptime commitment is included.']];
summary.getRange('A19:B25').values=descriptions;summary.getRange('B19:D25').merge(true);summary.getRange('B19:D25').format.wrapText=true;summary.getRange('A19:D25').format.rowHeight=94;
cell(summary,'E23','Source: https://www.samsung.com/us/memory-storage/portable-ssd/portable-ssd-t7-usb-3-2-1tb-gray-sku-mu-pc1t0t-am/');summary.getRange('E23').format.wrapText=true;
cell(summary,'A28','Basis: Final Design SRS, October 15, 2026, sections 3–7.');
cell(summary,'A29','Source documents are planning evidence; they do not establish test passes.');
setup(detail,'A1:J32',{A:10,B:22,C:43,D:12,E:18,F:15,G:18,H:50,I:8,J:87});
cell(detail,'A2','Equipment, materials, and software');detail.getRange('A2').format.font={size:16,bold:true};
cell(detail,'A3','Quantities are implementation resources, not purchase quantities. All unit costs are incremental cash estimates.');
detail.getRange('A5:J5').values=[['ID','Category','Resource / specification','Quantity','Unit','Unit cost','Extended cost','Use / cost basis','','Source / reviewed November 4, 2026']];heading(detail,5,'J');detail.getRange('I5').format.fill='#FFFFFF';
const srs='Warehouse_Final_Design_SRS_Assol_Abasova.pdf';
const rows=[
['H01','Existing hardware','M1 MacBook, 8 GB RAM',1,'host',0,'Existing student-owned computer; no acquisition.',`${srs}, §§4.2, 5.1, 6.7`],
['H02','Existing hardware','Mac charger / power supply',1,'existing unit',0,'Reuse existing supply; electricity not measured.',`${srs}, §6.7; existing equipment assumption`],
['V01','Virtual resources','ARM64 Linux guest: 2 vCPU / 3 GB RAM',1,'VM',0,'Trial allocation within existing host, not extra hardware.',`${srs}, §5.1`],
['V02','Virtual resources','20 GB expanding virtual disk',20,'GB capacity',0,'Uses host disk; capacity must be made available.',`${srs}, §§5.1, 6.7`],
['N01','Simulated equipment','2960-class Ethernet switches S1–S3',3,'virtual devices',0,'Packet Tracer objects; do not purchase switches.',`${srs}, §6.3`],
['N02','Simulated equipment','2911-class router R1',1,'virtual device',0,'Inter-VLAN routing via three subinterfaces.',`${srs}, §6.3`],
['N03','Simulated equipment','Scanner PC substitutes PC1 and PC2',2,'virtual PCs',0,'Wired simulated clients; no barcode scanner purchase.',`${srs}, §§1.1, 6.3`],
['N04','Simulated equipment','Administrator client ADMIN1',1,'virtual PC',0,'Supervisor / management client.',`${srs}, §6.3`],
['N05','Simulated equipment','WEB1 inventory and LOG1 syslog servers',2,'virtual servers',0,'Inventory HTTP and simulated Syslog endpoints.',`${srs}, §§4.3, 6.3`],
['M01','Cabling','Ethernet access links',5,'virtual links',0,'PC1, PC2, WEB1, ADMIN1, LOG1 to switches.',`${srs}, §6.3; derived count from connection plan`],
['M02','Cabling','Ethernet trunk links',3,'virtual links',0,'R1–S2, S1–S2, S2–S3; no physical cable length.',`${srs}, §6.3; derived count from connection plan`],
['M03','Connectors','RJ45 link-end equivalents',16,'virtual ends',0,'8 simulated Ethernet links × 2 ends. No connectors purchased.',`${srs}, §6.3; derived 8 × 2`],
['S01','Software','Cisco Packet Tracer',1,'installation',0,'Free educational access; proprietary; confirm account access.','https://www.netacad.com/courses/getting-started-cisco-packet-tracer/1000'],
['S02','Software','UTM direct-download edition',1,'installation',0,'Use free website/GitHub edition, not paid App Store edition.','https://docs.getutm.app/installation/macos/'],
['S03','Software','Ubuntu Server ARM64',1,'guest OS',0,'Free distribution; no commercial support subscription.','https://ubuntu.com/download/server/arm'],
['S04','Software','Nginx open-source edition',1,'guest service',0,'Static inventory HTML, TCP 80.','https://nginx.org/en/'],
['S05','Software','Ansible community / ansible-core',1,'guest tool',0,'Operator-invoked local deployment and recovery.','https://docs.ansible.com/projects/ansible/latest/installation_guide/intro_installation.html'],
['S06','Software','Uptime Kuma self-hosted',1,'container',0,'HTTP availability and status history; MIT licensed.','https://github.com/louislam/uptime-kuma/blob/master/LICENSE'],
['S07','Software','Prometheus',1,'container',0,'Local metrics storage and queries.','https://prometheus.io/docs/introduction/overview/'],
['S08','Software','Prometheus node exporter',1,'guest service',0,'Linux CPU, memory, and network metrics.','https://github.com/prometheus/node_exporter'],
['S09','Software','Grafana OSS',1,'container',0,'Self-hosted dashboard; no Grafana Cloud subscription.','https://grafana.com/oss/grafana/'],
['S10','Software','Docker Engine in Linux',1,'guest runtime',0,'Linux container runtime; Docker Desktop not required.','https://docs.docker.com/engine/'],
['S11','Software','Python 3',1,'interpreter',0,'Inventory validation using standard library.','https://www.python.org/about/'],
['S12','Software','Git and existing private GitHub repository',1,'repository',0,'Text configuration history; no paid plan required.','https://git-scm.com/ ; https://github.com/pricing']];
for(let i=0;i<rows.length;i++){const r=i+6;const [id,cat,item,q,u,c,n,src]=rows[i];detail.getRange(`A${r}:F${r}`).values=[[id,cat,item,q,u,c]];detail.getRange(`G${r}`).formulas=[[`=D${r}*F${r}`]];cell(detail,`H${r}`,n);cell(detail,`J${r}`,src);}
cell(detail,'C30','TOTAL NEW CASH COST');detail.getRange('G30').formulas=[['=SUM(G6:G29)']];detail.getRange('F6:G30').setNumberFormat(money);detail.getRange('D6:F29').format.font={color:'#0000FF'};detail.getRange('G6:G30').format.font={color:'#000000'};detail.getRange('A6:J29').format.rowHeight=62;detail.getRange('C6:C29').format.wrapText=true;detail.getRange('H6:J29').format.wrapText=true;detail.getRange('A30:H30').format.fill='#E4EAF0';detail.freezePanes.freezeRows(5);
setup(coverage,'A1:E20',{A:18,B:43,C:48,D:48,E:48});cell(coverage,'A2','Requirement coverage and scenario tradeoffs');coverage.getRange('A2').format.font={size:16,bold:true};
coverage.getRange('A4:E4').values=[['Requirement','Baseline','Minimum cost','25% additional','Verification / limitation']];heading(coverage,4,'E');
coverage.getRange('A5:E14').values=[
['FR01','3 switches, router, 5 endpoints; 3 VLANs','Same topology','Same topology','T01; verify VLANs, pings, inventory page.'],
['FR02','Link, HTTP, and gateway faults','Same separate trials','Same separate trials','T02; repeat each twice, reset between faults.'],
['FR03','Nginx in ARM64 VM','Same real HTTP service','Same real HTTP service','T03; ten requests ≤2 seconds; restart and reboot.'],
['FR04','Local Ansible playbook','Same operator-initiated recovery','Same operator-initiated recovery','T04; unchanged rerun zero changes; repair service/page.'],
['FR05','Kuma + Prometheus + exporter + Grafana','Install in stages; retain all required monitoring','Same monitoring stack','T05–T06; down/up ≤2 minutes; changing metrics.'],
['FR06','Python validator + Git history','Same validation and versioning','Same validation and versioning','T07; valid inventory and four invalid fixtures.'],
['UR4 / NFR01','Existing M1 / 8 GB host','Run simulation and VM separately','Same host resources','T08 pending; low free storage prevents VM readiness.'],
['NFR04','Synthetic records; local management; no secrets','Same safeguards','Same safeguards','T09; VLAN separation alone is not a firewall.'],
['FR07–FR08','Optional extensions outside required baseline','Omitted','No paid extension funded','Advanced tooling and manual AI work need separate evidence.'],
['Cost conclusion','Already minimum new cash cost: $0','Cannot reduce below $0','25% of $0 supplies no additional dollars','Student time, maintenance and storage still required.']];coverage.getRange('A5:E14').format.wrapText=true;coverage.getRange('A5:E14').format.rowHeight=76;cell(coverage,'A17','Source: Final Design SRS, sections 2–7. Planned coverage is not a passing implementation result.');
setup(log,'A1:G45',{A:19,B:19,C:19,D:22,E:22,F:58,G:38});cell(log,'A2','Cumulative project activity log');log.getRange('A2').format.font={size:16,bold:true};
cell(log,'A3','Enter actual work only. One line per session lasting at least 15 minutes. Times use America/New_York.');
log.getRange('A5:D5').values=[['Weeks','Period start','Period end','Deadline, 11:59 PM']];heading(log,5,'D');
const periods=[['1–2',null,'2026-09-11','2026-09-11'],['3–4','2026-09-12','2026-09-25','2026-09-25'],['5–6','2026-09-26','2026-10-09','2026-10-09'],['7–8','2026-10-10','2026-10-23','2026-10-23'],['9–10','2026-10-24','2026-11-06','2026-11-06'],['11–12','2026-11-07','2026-11-20','2026-11-20'],['13–14','2026-11-21','2026-12-06','2026-12-06']];
log.getRange('A6:D12').values=periods.map(p=>[p[0],...p.slice(1).map(d=>d?new Date(d+'T12:00:00Z'):null)]);log.getRange('B6:D12').setNumberFormat('mmm d, yyyy');
cell(log,'A14','First assignment body also says September 12; use the stated September 11 deadline.');
log.getRange('A16:G16').values=[['Work date','Start time','End time','Minutes','Hours','Detailed activity / result','Evidence / files']];heading(log,16,'G');
for(let r=17;r<=41;r++){log.getRange(`D${r}:E${r}`).formulas=[[`=IF(OR(B${r}="",C${r}=""),"",ROUND(MOD(C${r}-B${r},1)*1440,2))`,`=IF(D${r}="","",D${r}/60)`]];}
log.getRange('A17:A41').setNumberFormat('mmm d, yyyy');log.getRange('B17:C41').setNumberFormat('h:mm AM/PM');log.getRange('D17:D41').setNumberFormat('0');log.getRange('E17:E42').setNumberFormat('0.00');log.getRange('A17:C41').format.fill='#FFF2CC';log.getRange('F17:G41').format.fill='#FFF2CC';cell(log,'C42','TOTAL');log.getRange('D42:E42').formulas=[['=SUM(D17:D41)','=SUM(E17:E41)']];
log.getRange('D17:D41').conditionalFormats.addCustom('AND(ISNUMBER(D17),D17<15)',{fill:'#FCE4D6',font:{color:'#9C0006'}});log.freezePanes.freezeRows(16);
wb.recalculate();
console.log((await wb.inspect({kind:'table',range:'Budget!A10:E15',include:'values,formulas',tableMaxRows:6,tableMaxCols:5})).ndjson);
console.log((await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!',options:{useRegex:true,maxResults:20}})).ndjson);
for(const [name,range]of [['Budget','A1:E25'],['Materials','A1:H15'],['Requirements','A1:E14'],['Activity Log','A1:G20']]){const b=await wb.render({sheetName:name,range,scale:1,format:'png'});await fs.writeFile(`${out}/${name.replaceAll(' ','-')}.png`,new Uint8Array(await b.arrayBuffer()));}
for(const [file,range]of [['Materials-detail','A16:H30'],['Materials-sources','J5:J29']]){const b=await wb.render({sheetName:'Materials',range,scale:1,format:'png'});await fs.writeFile(`${out}/${file}.png`,new Uint8Array(await b.arrayBuffer()));}
await (await SpreadsheetFile.exportXlsx(wb)).save(`${out}/Warehouse_Project_Budget_Assol_Abasova.xlsx`);
// Recalculation check on a disposable post-export model state.
cell(summary,'B6',100);wb.recalculate();console.log('Budget ceiling sensitivity:',summary.getRange('B11:D11').values);cell(summary,'B6',0);
log.getRange('B17:C17').values=[[0.5,0.5208333333333333]];wb.recalculate();console.log('30-minute session check:',log.getRange('D17:E17').values);
