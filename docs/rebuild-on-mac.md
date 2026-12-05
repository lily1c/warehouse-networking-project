# Rebuild the Warehouse Lab on another Mac

**Start here.** Packet Tracer runs the simulated warehouse VLAN network. UTM runs the separate Ubuntu website, recovery playbook, and monitoring stack. The two networks are independent.

## 1. Install on the new Mac

1. Check **Apple menu > About This Mac**. An Apple M-series chip uses **ARM64/aarch64**. An Intel processor uses **AMD64/x86_64**. Download the **Ubuntu Server 24.04 LTS installer ISO** for that processor from [Ubuntu's 24.04 release page](https://releases.ubuntu.com/24.04/). Use a fresh installer ISO for this rebuild.
2. Install [UTM for macOS](https://docs.getutm.app/installation/macos/) and [Cisco Packet Tracer](https://www.netacad.com/resources/lab-downloads). The saved topology was verified with Packet Tracer 9.0.1. Start with that version if available.
3. Have Git and Python 3 available in Mac Terminal. Check `git --version`, `python3 --version` and `df -h .`. Budget room for the ISO and a guest disk that can grow to 20 GiB. Aim for at least 25 GiB free before starting a new build. Treat the advanced exercises as separate workloads with their own disk and RAM needs.
4. Sign in to GitHub with an account that can read this repository. From Mac Terminal:

~~~sh
git clone https://github.com/lily1c/warehouse-networking-project.git
cd warehouse-networking-project
git rev-parse --short HEAD
python3 -B -m unittest discover -s tests -v
python3 -B src/validate_inventory.py data/inventory.json
~~~

The two Python checks should report ten passing tests and a valid intended inventory.

## 2. Open the simulator

In Packet Tracer, open `lab/Warehouse-current.pkt` from the checkout. Use **File > Save As** to work on a copy outside the checkout. Confirm all eight links settle, and from PC1 and PC2 open `http://192.168.20.10/` in their simulated browsers. A manual rebuild from the nine devices and checked-in IOS files is documented in [Packet Tracer build](packet-tracer-build.md).

## 3. Build the real Linux lab

Follow the [Linux build guide](linux-build.md) to create an isolated Ubuntu VM, generate SSH access on the new Mac, transfer the tracked source, deploy the site and start the three monitoring services. Use the guest IP printed by UTM's Ubuntu console for real browser and SSH access. The simulated address belongs inside Packet Tracer.

If both Macs are Apple Silicon and you prefer to preserve the old guest state, UTM also offers **Export** for a fully shut-down VM. Transfer the exported `.utm` bundle privately, open it on the new Mac, then verify its address and access. Keep the original until you verify your copy. [UTM actions](https://docs.getutm.app/basics/actions/)

## 4. Finish the tests

Use the [remaining tests checklist](remaining-tests.md) and the [system test results PDF](Warehouse_System_Test_Results_Assol_Abasova.pdf). Rerun the baseline on the new Mac before injecting faults. The PDF records the existing evidence through December 5, 2026. Keep any new evidence dated with the tested commit and machine.

Keep VM disks and snapshots, private SSH keys, passwords/tokens, and local secret files out of Git. A clean Ubuntu rebuild generates fresh dashboard and SSH access. For the advanced exercises, start with [the prerequisites and evidence requirements](../advanced/README.md).
