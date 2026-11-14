# Dedicated warehouse Linux lab

Status: deployed and verified November 13, 2026. See [observed results and access instructions](https://github.com/lily1c/warehouse-networking-project/blob/main/evidence/linux-lab-2026-11-13.md). The procedure below is retained as the build reference.

## Prepare the guest

Create a new UTM ARM64 Ubuntu Server guest named Warehouse Lab. Start with 2 vCPU, 3 GB RAM, a 20 GB expanding disk, and shared networking. Verify storage capacity before downloading the image or creating the disk. Host storage remains tight after cache cleanup; check available space before any further installation. The existing guest has already been expanded to a 20 GiB sparse disk. Use the SCSI interface for its cloud-init ISO; USB prevented this cloud image from applying the initial configuration.

During Ubuntu setup, use a unique local account and enable SSH for administration. Do not publish guest ports to the Internet. Check that the actual guest address and host networks do not overlap with the simulated 192.168.10.0/24, 192.168.20.0/24, and 192.168.30.0/24 networks. Record `uname -m`, OS release, IP address, UTM version, RAM, disk use and software versions.

Clone the private repository inside this dedicated guest. Do not store a GitHub token in a command, tracked file, or screenshot. Install prerequisites using the guest's package manager:

```sh
sudo apt update
sudo apt install python3 ansible nginx prometheus-node-exporter
python3 -m unittest discover -s tests -v
ansible-playbook -i localhost, automation/deploy.yml --ask-become-pass
```

Run the playbook again without changes and save the output. A zero-change second run is an acceptance target, not assumed from the task definitions. The playbook validates inventory before service changes, copies canonical HTML, validates Nginx before applying a reload, starts the service, and verifies exact HTTP content. Configuration backups are retained by the copy/template tasks.

From the Mac, substitute the verified guest address:

```sh
python3 src/check_http.py http://GUEST_ADDRESS/
```

The checker makes ten requests, compares the complete canonical HTML, and exits unsuccessfully if any request fails, differs, or exceeds two seconds. Repeat after restarting Nginx and rebooting the guest. Do not enter a simulated Packet Tracer server address here.

## Monitoring

Install Docker Engine inside Linux using its [official Ubuntu instructions](https://docs.docker.com/engine/install/ubuntu/). Docker Desktop on the Mac is not needed. Before pulling monitoring images, inspect the selected image manifests for Linux/ARM64 support and record exact tags and resolved digests. Put `KUMA_IMAGE`, `PROMETHEUS_IMAGE`, and `GRAFANA_IMAGE` in an untracked `monitoring/.env`. Verified ARM64 digests are recorded in `monitoring/.env.example`; the deployed Kuma image is the slim variant. Copy this example to the untracked `.env` to reproduce the verified image selection.

Configure the guest-native node exporter to listen only on `127.0.0.1:9100`. Inspect its installed systemd unit and package environment file before editing the arguments, since package layouts can differ. Confirm its `/metrics` endpoint works locally and that no unwanted external listener remains.

Then start the services in stages:

```sh
cd monitoring
docker compose up -d kuma
docker compose up -d prometheus grafana
```

All three containers use Linux host networking, so their localhost is the guest. They store data in persistent Docker volumes. This authored configuration restricts dashboard listeners to guest loopback. From the Mac, open an SSH tunnel, substituting the real account and guest address:

```sh
ssh -N -L 3001:127.0.0.1:3001 -L 3000:127.0.0.1:3000 -L 9090:127.0.0.1:9090 USER@GUEST_ADDRESS
```

Open the dashboards on the Mac at `http://127.0.0.1:3001` and `http://127.0.0.1:3000`. Set unique dashboard credentials locally; keep them out of Git. The SSH tunnel carries local management access. Kuma should check `http://127.0.0.1:80` every 60 seconds, with zero extra retries. Grafana's provisioned data source points to Prometheus. Create panels for guest CPU, available memory, and network traffic, and verify changing values. Save the dashboard JSON to the repository after removing sensitive values.

## Recovery and evidence

In this dedicated lab only, stop Nginx while leaving monitoring alive. Record when Kuma reports down. Invoke the playbook manually, then record HTTP success and the up event. Each indication should occur within two minutes. In a separate trial, alter the served page and verify the playbook restores canonical content. Reset between trials. Validate the known-good page again after a VM reboot.

Record observed results, timestamps, commands and screenshots for service tests. A monitor inside this guest cannot independently report its own whole-VM failure. Preserve monitoring data separately from Git; Docker volumes are not repository backups.
