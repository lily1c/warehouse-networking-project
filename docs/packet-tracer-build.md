# Build the warehouse network in Packet Tracer

These instructions implement the supplied address and port plan. The original `PracticalProject.pkt` was copied to `lab/PracticalProject-original-unverified.pkt` for inspection after installation. Its contents and relevance are not yet verified. Keep that file unchanged and save the warehouse baseline under a different name.

## Installation

Obtain the macOS installer from [Cisco's Resource Hub](https://www.netacad.com/resources/lab-downloads). A Cisco account may be needed. Follow the [official installation instructions](https://www.netacad.com/skillsforall/files/Cisco_Packet_Tracer_Download_and_Installation_Instructions.pdf). The user must review the license agreement and enter any required administrator credentials. Record the installed version.

## Devices and cables

Create three 2960 switches named S1, S2, S3, one 2911 router named R1, three PCs named PC1, PC2, ADMIN1, and two servers named WEB1 and LOG1. Confirm model interface names before applying configuration.

| Link | First port | Second port | Cable selection |
| --- | --- | --- | --- |
| R1–S2 | R1 G0/0 | S2 G0/1 | Copper straight-through |
| S1–S2 | S1 G0/1 | S2 G0/2 | Copper crossover / automatic selection |
| S2–S3 | S2 F0/24 | S3 G0/1 | Copper crossover / automatic selection |
| PC1–S1 | PC1 FastEthernet0 | S1 F0/1 | Copper straight-through |
| PC2–S1 | PC2 FastEthernet0 | S1 F0/2 | Copper straight-through |
| WEB1–S2 | WEB1 FastEthernet0 | S2 F0/1 | Copper straight-through |
| ADMIN1–S3 | ADMIN1 FastEthernet0 | S3 F0/1 | Copper straight-through |
| LOG1–S3 | LOG1 FastEthernet0 | S3 F0/2 | Copper straight-through |

## Configuration

On each fresh router/switch CLI, decline the initial configuration dialog if shown. Paste the corresponding file from `configs/`. Commands assume the proposed interface names. Inspect rejected commands and correct them for the installed simulator. The configs define VLANs 10, 20, and 30, permit those VLANs on trunks, use native VLAN 1 with no endpoints, disable unused switch ports, and send supported Syslog events to LOG1. They do not configure SSH credentials or enforce inter-VLAN filtering.

Set endpoints under Desktop → IP Configuration using `data/inventory.json`. All use mask `255.255.255.0` and gateway `192.168.<VLAN>.1`. No DNS is needed for numeric URLs.

On WEB1, enable HTTP under Services and replace `index.html` with `src/index.html`. On LOG1, enable SYSLOG. From PC1 and PC2, browse to `http://192.168.20.10` and inspect all three records.

Save as `lab/Warehouse-baseline.pkt` only after verifying the configuration. Export actual running configurations to a separate evidence directory, so intended configuration is distinguishable from what was applied.

## Baseline and fault evidence

1. Inspect `show vlan brief`, `show interfaces trunk`, switch management interfaces, and R1 `show ip interface brief` and `show ip route`.
2. Warm up ARP, then record five consecutive successful pings from each scanner to WEB1 and three correct page loads per client.
3. Link fault: on S2, shut down F0/1. Both scanner clients should lose ping and HTTP. Restore with `no shutdown`.
4. HTTP fault: leave the link up and disable only WEB1 HTTP. Ping should work while the page fails. Enable HTTP again.
5. Gateway fault: set only PC1's gateway to unused `192.168.10.254`. PC1 should still reach local PC2 but lose WEB1 access. PC2 should retain WEB1 access. Restore PC1 gateway to `192.168.10.1`.
6. Reset to the verified baseline between faults. Repeat each fault twice and retain observations, repairs, and successful retests. Save and reopen the baseline to verify persistence.

These are expected outcomes, not completed test results. Syslog may show link events but is not assumed to show an HTTP-service or endpoint-gateway change.
