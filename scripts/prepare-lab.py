"""Generate intended lab files from the supplied warehouse address plan.

Run only to regenerate these authored files. Generated configs have not been
applied to Packet Tracer and do not describe the unverified original .pkt file.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def write(name, content):
    path = ROOT / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content)


records = [
    ("PC1", "scanner", 10, 11), ("PC2", "scanner", 10, 12),
    ("WEB1", "web", 20, 10), ("ADMIN1", "admin", 30, 10),
    ("LOG1", "syslog", 30, 20), ("S1", "switch", 30, 11),
    ("S2", "switch", 30, 12), ("S3", "switch", 30, 13),
    ("R1.G0/0.10", "router-interface", 10, 1),
    ("R1.G0/0.20", "router-interface", 20, 1),
    ("R1.G0/0.30", "router-interface", 30, 1),
]
devices = []
for name, role, vlan, host in records:
    device = dict(name=name, role=role, vlan=vlan, ip=f"192.168.{vlan}.{host}", prefix=24)
    if role != "router-interface":
        device["gateway"] = f"192.168.{vlan}.1"
    devices.append(device)
write("data/inventory.json", json.dumps(devices, indent=2) + "\n")
items = [dict(id="WH-1001", description="Packing tape", location="A-01", quantity=24),
         dict(id="WH-1002", description="Small shipping box", location="B-03", quantity=80),
         dict(id="WH-1003", description="Safety gloves", location="C-02", quantity=36)]
write("data/items.json", json.dumps(items, indent=2) + "\n")
rows = "\n".join(f'<tr><td>{i["id"]}</td><td>{i["description"]}</td><td>{i["location"]}</td><td>{i["quantity"]}</td></tr>' for i in items)
write("src/index.html", f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Warehouse Inventory</title></head>
<body><h1>Warehouse Inventory</h1><p>Receiving and picking reference</p>
<table border="1" cellpadding="8"><tr><th>Item ID</th><th>Description</th><th>Bin</th><th>Quantity</th></tr>
{rows}
</table><p>Fictional stock records for the networking lab. Read-only inventory.</p></body></html>
''')
base = "enable\nconfigure terminal\nno ip domain-lookup\n"
vlans = "vlan 10\n name SCANNERS\nvlan 20\n name INVENTORY\nvlan 30\n name MANAGEMENT\nexit\n"
trunk = " switchport mode trunk\n switchport trunk native vlan 1\n switchport trunk allowed vlan 10,20,30\n no shutdown\nexit\n"
plans = {
    "S1": (11, [("FastEthernet0/1", "S2 F0/2")], [("FastEthernet0/2", 10, "PC1"), ("FastEthernet0/3", 10, "PC2")], ["FastEthernet0/4-24", "GigabitEthernet0/1-2"]),
    "S2": (12, [("FastEthernet0/1", "R1 G0/0"), ("FastEthernet0/2", "S1 F0/1"), ("FastEthernet0/3", "S3 F0/1")], [("FastEthernet0/4", 20, "WEB1")], ["FastEthernet0/5-24", "GigabitEthernet0/1-2"]),
    "S3": (13, [("FastEthernet0/1", "S2 F0/3")], [("FastEthernet0/2", 30, "ADMIN1"), ("FastEthernet0/3", 30, "LOG1")], ["FastEthernet0/4-24", "GigabitEthernet0/1-2"]),
}
for name, (host, trunks, access, unused) in plans.items():
    config = base + f"hostname {name}\n" + vlans
    for interface, target in trunks:
        config += f"interface {interface}\n description TRUNK_to_{target.replace(' ', '_')}\n" + trunk
    for interface, vlan, target in access:
        config += f"interface {interface}\n description ACCESS_to_{target}\n switchport mode access\n switchport access vlan {vlan}\n spanning-tree portfast\n no shutdown\nexit\n"
    for interfaces in unused:
        config += f"interface range {interfaces}\n description UNUSED\n shutdown\nexit\n"
    config += f"interface vlan 30\n ip address 192.168.30.{host} 255.255.255.0\n no shutdown\nexit\nip default-gateway 192.168.30.1\nlogging 192.168.30.20\nend\nwrite memory\n"
    write(f"configs/{name}.ios", config)
config = base + "hostname R1\ninterface GigabitEthernet0/0\n description TRUNK_to_S2\n no ip address\n no shutdown\nexit\n"
for vlan in (10, 20, 30):
    config += f"interface GigabitEthernet0/0.{vlan}\n encapsulation dot1Q {vlan}\n ip address 192.168.{vlan}.1 255.255.255.0\nexit\n"
config += "interface GigabitEthernet0/1\n shutdown\nexit\ninterface GigabitEthernet0/2\n shutdown\nexit\nlogging 192.168.30.20\nend\nwrite memory\n"
write("configs/R1.ios", config)
print("Prepared intended inventory, HTML, and four IOS configurations.")
