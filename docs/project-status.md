# Warehouse project status

Updated November 13, 2026. All project links point to the [GitHub repository](https://github.com/lily1c/warehouse-networking-project).

## Observed

- [Packet Tracer 9.0.1 lab](<https://github.com/lily1c/warehouse-networking-project/blob/main/lab/Warehouse-current.pkt>) contains the warehouse topology. [Baseline notes](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-baseline-2026-11-04.md>) record five probes and three correct page loads from each scanner after address learning. VLAN/trunk review and save/reopen checks remain.
- [Fault notes](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/packet-tracer-faults-2026-11-04.md>) record one PC1 link fault and one HTTP fault. Repetitions, both-client recovery and wrong-gateway testing remain.
- Ten address-validator tests passed on Nov 13. See [verification record](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/verification-2026-11-13.md>).
- [Linux inventory](<https://github.com/lily1c/warehouse-networking-project/blob/main/data/linux-inventory.json>) marks the new guest boot-blocked. First boot stalled at network startup and SSH never connected. No Linux services are installed or tested.

## Linux lab

At Assol’s direction, the stopped Lab 6 VM and three Lab 4/5 recovery VM bundles were deleted. A dedicated Warehouse Lab ARM64 VM was created with 2 vCPU, 3 GiB RAM and a 20 GiB virtual disk. Host free space after creation was about 4.9 GiB. Its first boot has not completed. Next, repair guest network setup, verify SSH/address, then deploy Nginx and Ansible and add monitoring in stages.

## Remaining work

1. Complete VLAN/trunk and save/reopen checks.
2. Run the wrong-gateway test and repeat each fault twice, verifying both clients after recovery.
3. Repair Linux first boot, deploy the real inventory page, test Ansible recovery, then monitoring.
4. Complete the [confirmed advanced exercises](<https://github.com/lily1c/warehouse-networking-project/blob/main/advanced/README.md>).
5. Update the [acceptance checklist](<https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/acceptance.csv>) only with observed results.
