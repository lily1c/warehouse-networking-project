# Remaining warehouse acceptance checks

Use a disposable Packet Tracer copy and the dedicated Warehouse Lab guest. Record the date/time zone, Mac and VM identity, Git revision, case ID and trial number. For each trial capture expected and observed behavior, its supporting output, the cause of any difference, the corrective action and the fresh retest. A missing result stays open. The [December 5 results PDF](Warehouse_System_Test_Results_Assol_Abasova.pdf) is the record of what has already been verified.

## Packet Tracer T01 and T02

Open the saved copy and let the links settle. From PC1 and PC2, warm up address resolution and run `ping -n 5 192.168.20.10`. Require five replies per scanner. Use **Desktop > Web Browser** and load `http://192.168.20.10/index.html?run=1`, then change the query value for each of two more loads. Each result should show WH-1001/Packing tape/A-01/24, WH-1002/Small shipping box/B-03/80, and WH-1003/Safety gloves/C-02/36.

- On S1, S2 and S3, capture `show vlan brief`, `show interfaces trunk` and `show ip interface brief`. Confirm trunk VLANs 10, 20 and 30 and the [exact port map](packet-tracer-build.md#devices-and-cables). On R1 confirm three up/up subinterfaces and connected routes via `show ip route`. Check ADMIN1 reaches the switch management addresses and LOG1. In LOG1 Services, verify Syslog is On; capture an event from the link trial if supported.
- Run the three fault rows below twice each. Restore the baseline immediately after every trial and verify both scanners return to 5/5 pings and three correct fresh loads. Record exact UI messages and CLI results instead of only checked boxes.

| Fault | Trigger and expected observation | Restore |
| --- | --- | --- |
| WEB1 access link | On S2: `enable`, `configure terminal`, `interface FastEthernet0/4`, `shutdown`. PC1 and PC2 lose WEB1 ping and fresh HTTP. Inspect the port state. | Same interface: `no shutdown`, then `end`. Allow the link and address learning to recover. |
| WEB1 HTTP | WEB1 > Services > HTTP > Off. Verify Off persisted. Both PCs still ping WEB1; a fresh browser request fails. | Switch HTTP On and request a distinct URL on both PCs. |
| PC1 gateway | On PC1 > Desktop > IP Configuration, change the default gateway to `192.168.10.254`. PC1 still reaches PC2 on the same VLAN but loses WEB1. PC2 still reaches WEB1. | Restore gateway `192.168.10.1`. |

**Closeout:** After recovery, save the restored copy, close it, reopen it and rerun the baseline. Capture a known-good router/switch configuration and leave all fault settings restored.

If the canvas is difficult to use, open the **Workspace List**, select the device name and press **Return**. This reached PC1 and PC2 during the December 5 rerun.

## Linux restart, recovery and monitoring

Use the [new Mac setup](linux-build.md), then test these in order:

1. **T03:** From the Mac run `python3 src/check_http.py "http://$GUEST_IP/"` and save its JSON. In the guest run `sudo systemctl restart nginx` and repeat the checker from the Mac. Reboot the guest with `sudo systemctl reboot`, check its current IP, reconnect and repeat. Require ten exact HTTP 200 responses within two seconds each on all three batches. Verify monitoring resumed after reboot with `sudo docker compose ps` in `~/warehouse/monitoring`.
2. **T04:** Run the playbook twice, expecting zero changes on the unchanged second run. On the dedicated guest stop Nginx with `sudo systemctl stop nginx`, verify the Mac check fails, then run `ansible-playbook -i localhost, automation/deploy.yml --ask-become-pass` from `~/warehouse`. Require the service active and the Mac check passing. In a separate test, back up the guest's served copy of `/var/www/warehouse/index.html`, change its text on the guest and verify the exact-body checker detects the difference. Reapply the playbook and require ten correct responses.
3. **T05/T06:** With Kuma Up, time from the Nginx stop to the first Down. Restore with the playbook and time from successful HTTP recovery to Up. Require each interval within 120 seconds. Verify Prometheus target Up and Grafana has changing CPU, available memory and network metrics. Capture monitor events and dashboard values.
4. **ENV/SEC:** Run the baseline profile for 15 minutes. At start, midpoint and end record Mac disk and memory pressure plus guest `df -h`, `free -h` and service checks. Confirm `ss -lnt` shows guest ports 3000/3001/9090/9100 on loopback and the dashboards are reached through the tunnel. Keep credentials out of evidence and Git.

## Advanced cases T08-T12

Follow the [advanced exercise setup and acceptance criteria](../advanced/README.md). Run T08–T11 one profile at a time after baseline acceptance and record actual backend and target evidence. The December 5 run did not execute these profiles. The PDF retains the December 4 sanitized T12 diagnosis comparison. Use it as the review record; keep any additional prompt and response with the known cause and a short assessment.
