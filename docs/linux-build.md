# Build the Warehouse Lab Ubuntu VM

This guide reconstructs the Linux service that was [verified November 13, 2026](../evidence/linux-lab-2026-11-13.md). The verified build used Ubuntu Server 24.04 ARM64. An Intel Mac uses the same source and an AMD64 guest with architecture-matched monitoring images. The simulator runs separately.

## 1. Create and install the guest

1. In UTM choose **Create a New Virtual Machine > Virtualize > Linux**. Select the Ubuntu Server 24.04 LTS installer ISO for your [Mac's processor](rebuild-on-mac.md#1-install-on-the-new-mac).
2. Set two vCPUs, **3072 MiB RAM**, a **20 GiB expandable disk**, and **Shared Network**. Name it **Warehouse Lab**. Ensure the host has enough room for the installer and virtual disk.
3. Start Ubuntu setup, install onto the new virtual disk, create a local administrator named `warehouse` with a unique password, and choose **Install OpenSSH server**. Eject the installer ISO when prompted and boot the installed guest.
4. In the Ubuntu console, verify the OS, architecture, disk and IP:

~~~sh
cat /etc/os-release
uname -m
df -h /
free -h
ip -br -4 addr
~~~

Use the IPv4 address of the UTM network interface. Record it for each boot as DHCP may change it. Keep the guest on Shared Network and check that its network does not overlap with the three simulated subnets. If you are restoring the old cloud-image VM instead, the [original Linux run](../evidence/linux-lab-2026-11-13.md) records why its cloud-init seed needed a SCSI attachment. A standard installer ISO needs no separate cloud-init seed.

## 2. Set up SSH and transfer this checkout

On the **new Mac**, open Terminal in the Git checkout. Generate a dedicated key, choosing an unused filename if that path already exists. Keep the private key on the Mac.

~~~sh
install -d -m 700 "$HOME/.ssh"
ssh-keygen -t ed25519 -f "$HOME/.ssh/warehouse_lab_new_mac"
cat "$HOME/.ssh/warehouse_lab_new_mac.pub"
~~~

Copy the single **public-key** line. In the UTM console, signed in as `warehouse`, add it as a new line to `~/.ssh/authorized_keys`:

~~~sh
install -d -m 700 ~/.ssh
touch ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
nano ~/.ssh/authorized_keys
sudo systemctl enable --now ssh
~~~

In the **Mac** terminal, replace `GUEST_IPV4_HERE` with the address from step 1. Validate the SSH host fingerprint against the guest console output of `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` before accepting it. Use the same terminal variables later.

~~~sh
GUEST_IP='GUEST_IPV4_HERE'
WAREHOUSE_KEY="$HOME/.ssh/warehouse_lab_new_mac"
ssh -i "$WAREHOUSE_KEY" "warehouse@$GUEST_IP"
~~~

After SSH works, type `exit` to return to the Mac. From the Mac checkout, copy the tracked snapshot into a fresh `~/warehouse` inside the guest. This transfer keeps your GitHub login on the Mac.

~~~sh
git rev-parse HEAD
git archive --format=tar HEAD | ssh -i "$WAREHOUSE_KEY" "warehouse@$GUEST_IP" \
  'mkdir -p "$HOME/warehouse" && tar -xf - -C "$HOME/warehouse"'
ssh -i "$WAREHOUSE_KEY" "warehouse@$GUEST_IP"
~~~

If SSH cannot connect, use the UTM console to confirm the IP and `systemctl status ssh`. If it rejects the key, check the account name and public key line and permissions. Run the Mac SSH command from the Mac terminal.

## 3. Deploy Nginx

In the **Ubuntu guest**, run:

~~~sh
cd "$HOME/warehouse"
sudo apt update
sudo apt install -y python3 ansible nginx prometheus-node-exporter curl
python3 -B -m unittest discover -s tests -v
python3 -B src/validate_inventory.py data/inventory.json
ansible-playbook -i localhost, automation/deploy.yml --ask-become-pass
ansible-playbook -i localhost, automation/deploy.yml --ask-become-pass
systemctl is-active nginx
~~~

The second play should report `changed=0` and `failed=0`. The playbook manages the canonical `/var/www/warehouse/index.html`, the Nginx site configuration and service startup. In a separate **Mac** terminal, re-set `GUEST_IP` and run from the Git checkout:

~~~sh
python3 src/check_http.py "http://$GUEST_IP/"
~~~

The expected result is ten HTTP 200 responses with byte-for-byte expected content, each within two seconds. Once the site passes, continue to monitoring.

## 4. Start monitoring

Inside the **guest**, install Docker Engine, Buildx and the Compose plugin using [Docker's official Ubuntu steps](https://docs.docker.com/engine/install/ubuntu/). Confirm `sudo docker version` and `sudo docker compose version`. Docker runs in the guest.

Check `systemctl cat prometheus-node-exporter` for the package's environment path. For the verified Ubuntu layout, run `sudoedit /etc/default/prometheus-node-exporter` and add `--web.listen-address=127.0.0.1:9100` to `ARGS`, keeping any other needed arguments. Restart and test:

~~~sh
sudo systemctl restart prometheus-node-exporter
sudo systemctl enable prometheus-node-exporter
curl -fsS -o /dev/null http://127.0.0.1:9100/metrics
ss -lnt 'sport = :9100'
~~~

Expect only guest loopback on port 9100. In `~/warehouse/monitoring` select the image set:

- **ARM64** `uname -m` prints `aarch64`. Copy the tracked, verified image pins with `cp .env.example .env` on a fresh checkout.
- **AMD64** `uname -m` prints `x86_64`. Create an untracked `.env` with the same three variable names. Resolve `linux/amd64` digests for Uptime Kuma slim, Prometheus and Grafana OSS using each image's published tags and `sudo docker buildx imagetools inspect IMAGE:TAG`. Record the actual three pins. The ARM64 pins describe the previously tested guest.

~~~sh
cd "$HOME/warehouse/monitoring"
sudo docker compose config --quiet
sudo docker compose up -d kuma
sudo docker compose up -d prometheus grafana
sudo docker compose ps
ss -lnt
~~~

Compose automatically loads the override file in this directory. The monitored services use persistent volumes. Expected dashboard/exporter listeners are guest loopback ports **3001, 3000, 9090 and 9100**.

## 5. Connect the dashboards from the Mac

In a separate **Mac Terminal** window, set the same `GUEST_IP` and `WAREHOUSE_KEY` values and leave this running:

~~~sh
ssh -i "$WAREHOUSE_KEY" -N -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:3001:127.0.0.1:3001 \
  -L 127.0.0.1:3000:127.0.0.1:3000 \
  -L 127.0.0.1:9090:127.0.0.1:9090 \
  "warehouse@$GUEST_IP"
~~~

- **Kuma** `http://127.0.0.1:3001/`. Create a unique local account and an HTTP monitor for `http://127.0.0.1:80/` at **60 seconds**, **zero retries**. Confirm Up.
- **Prometheus** `http://127.0.0.1:9090/targets`. Confirm the `warehouse-linux` exporter target is Up.
- **Grafana** `http://127.0.0.1:3000/`. Complete first sign-in using the selected image's initial account procedure, set a unique password and open the provisioned **Warehouse Linux Lab** dashboard. Confirm the CPU, available memory and network panels are populated, then check fresh values after several 15-second scrapes.

Store local credentials securely outside the repo. Then run [the remaining tests](remaining-tests.md#linux-restart-recovery-and-monitoring). During an intentional Nginx outage, leave monitoring running and restore Nginx before ending the session.
