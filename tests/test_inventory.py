import copy
import json
from pathlib import Path
import unittest
from src.validate_inventory import validate

ROOT = Path(__file__).resolve().parents[1]


class InventoryTests(unittest.TestCase):
    def setUp(self):
        self.inventory = json.loads((ROOT / "data/inventory.json").read_text())

    def test_baseline(self):
        self.assertEqual(validate(self.inventory), [])

    def test_missing_field(self):
        del self.inventory[0]["role"]
        self.assertTrue(any("missing fields" in e for e in validate(self.inventory)))

    def test_duplicate_ip(self):
        self.inventory[1]["ip"] = self.inventory[0]["ip"]
        self.assertTrue(any("duplicate IP" in e for e in validate(self.inventory)))

    def test_invalid_prefix(self):
        self.inventory[0]["prefix"] = 33
        self.assertTrue(any("prefix" in e for e in validate(self.inventory)))

    def test_outside_gateway(self):
        self.inventory[0]["gateway"] = "192.168.20.1"
        self.assertTrue(any("gateway must" in e for e in validate(self.inventory)))

    def test_wrong_vlan_subnet(self):
        self.inventory[0]["ip"] = "192.168.20.11"
        self.assertTrue(any("usable host" in e for e in validate(self.inventory)))

    def test_broadcast_address(self):
        self.inventory[0]["ip"] = "192.168.10.255"
        self.assertTrue(any("usable host" in e for e in validate(self.inventory)))

    def test_malformed_address(self):
        self.inventory[0]["ip"] = "bad-address"
        self.assertTrue(any("invalid IPv4" in e for e in validate(self.inventory)))

    def test_router_has_no_gateway(self):
        self.inventory[-1]["gateway"] = "192.168.30.1"
        self.assertTrue(any("must not have" in e for e in validate(self.inventory)))

    def test_empty_inventory(self):
        self.assertTrue(validate([]))


if __name__ == "__main__":
    unittest.main()
