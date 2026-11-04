"""Validate the warehouse's intended addressing; this does not discover live devices."""
import argparse
import ipaddress
import json
from pathlib import Path

NETWORKS = {v: ipaddress.IPv4Network(f"192.168.{v}.0/24") for v in (10, 20, 30)}


def validate(devices):
    errors, names, addresses = [], set(), set()
    if not isinstance(devices, list) or not devices:
        return ["Inventory must be a nonempty list"]
    for index, device in enumerate(devices):
        label = f"record {index + 1}"
        if not isinstance(device, dict):
            errors.append(f"{label}: expected an object")
            continue
        required = {"name", "role", "vlan", "ip", "prefix"}
        missing = required - device.keys()
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
            continue
        label = device["name"]
        if not isinstance(label, str) or not label.strip():
            errors.append(f"record {index + 1}: name must be nonempty text")
            continue
        if label in names:
            errors.append(f"{label}: duplicate name")
        names.add(label)
        if device["role"] not in {"router-interface", "switch", "scanner", "admin", "web", "syslog"}:
            errors.append(f"{label}: unknown role")
        vlan = device["vlan"]
        if type(vlan) is not int or vlan not in NETWORKS:
            errors.append(f"{label}: VLAN must be 10, 20, or 30")
            continue
        if type(device["prefix"]) is not int or device["prefix"] != 24:
            errors.append(f"{label}: prefix must match the /24 address plan")
            continue
        network = NETWORKS[vlan]
        try:
            address = ipaddress.IPv4Address(device["ip"])
        except (ValueError, TypeError, ipaddress.AddressValueError):
            errors.append(f"{label}: invalid IPv4 address")
            continue
        if address in addresses:
            errors.append(f"{label}: duplicate IP {address}")
        addresses.add(address)
        if address not in network or address in (network.network_address, network.broadcast_address):
            errors.append(f"{label}: IP is not a usable host in VLAN {vlan}")
        expected_gateway = network.network_address + 1
        if device["role"] == "router-interface":
            if device.get("gateway") is not None:
                errors.append(f"{label}: router interface must not have a default gateway")
            if address != expected_gateway:
                errors.append(f"{label}: router interface must use {expected_gateway}")
        else:
            try:
                gateway = ipaddress.IPv4Address(device.get("gateway"))
                if gateway != expected_gateway:
                    errors.append(f"{label}: gateway must be {expected_gateway}")
                if address == expected_gateway:
                    errors.append(f"{label}: endpoint uses reserved router address")
            except (ValueError, TypeError, ipaddress.AddressValueError):
                errors.append(f"{label}: missing or invalid gateway")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inventory", type=Path)
    args = parser.parse_args()
    try:
        errors = validate(json.loads(args.inventory.read_text()))
    except (OSError, json.JSONDecodeError) as error:
        parser.exit(1, f"Cannot read inventory: {error}\n")
    if errors:
        parser.exit(1, "\n".join(errors) + "\n")
    print("PASS: intended inventory addressing is valid (not a live network test)")


if __name__ == "__main__":
    main()
