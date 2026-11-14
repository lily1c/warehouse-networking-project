# Warehouse Network Operations Guide

Files link directly to the [GitHub repository](https://github.com/lily1c/warehouse-networking-project).

- [Saved Packet Tracer lab](<https://github.com/lily1c/warehouse-networking-project/blob/main/lab/Warehouse-current.pkt>)
- [Address inventory](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/inventory.json>), [stock records](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/items.json>), [Linux lab status](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/linux-inventory.json>)
- [Baseline evidence](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-baseline-2026-11-04.md>), [partial fault evidence](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-faults-2026-11-04.md>), [acceptance checklist](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/acceptance.csv>)
- [Packet Tracer build procedure](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/packet-tracer-build.md>), [Linux lab procedure](<https://github.com/lily1c/warehouse-networking-project/blob/main/docs/linux-build.md>)
- [IOS configurations](<https://github.com/lily1c/warehouse-networking-project/tree/main/configs>), [Ansible deployment](<https://github.com/lily1c/warehouse-networking-project/blob/main/automation/deploy.yml>), [monitoring setup](<https://github.com/lily1c/warehouse-networking-project/tree/main/monitoring>)

The Packet Tracer topology uses three switches and VLANs 10, 20, and 30. Recorded baseline checks show five pings and three correct inventory page loads from each scanner after address learning. One link-fault trial and one HTTP-fault trial were recorded from PC1. Repeat trials, both-client recovery, the wrong-gateway test, VLAN/trunk review, and save/reopen checks remain pending.

The separate Linux guest is deployed and verified. See [Linux acceptance evidence](https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/linux-lab-2026-11-13.md) for access, observed results, credentials location and current storage constraints. Nginx/Ansible recovery, Kuma failure timing, metrics and reboot persistence passed.
