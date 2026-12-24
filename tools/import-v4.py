#!/usr/bin/env python3
"""Validate the approved native workbook and produce an INTERNAL staging catalog.
No public retail destinations, shopping buttons, or product approvals are produced.
Requires openpyxl; use the same exact workbook supplied in the final handoff.
"""
import argparse
import hashlib
import json
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
from openpyxl import load_workbook

PRODUCT_HEADERS = ("Product ID", "Category", "Product / specification", "Scope", "Safety / review note", "Walmart candidate", "Walmart observed $", "Amazon candidate", "Consolidation status")
VEHICLE_HEADERS = ("Product ID", "Vehicle category", "Product / specification", "Original IDs mapped", "Safety / review note", "Walmart candidate", "Amazon candidate")
LINK_HEADERS = ("Product ID", "Placement", "Retailer", "Candidate URL (not affiliate)", "Status", "Activation requirement")
SCOPES = {"Approved package": 52, "Homeowner candidate": 30, "New review candidate": 29, "Educational placement - audit needed": 8, "New addition": 1}
BLANKETS = {"SOS-014": "Car & Go-Bag", "SOS-041": "Car & Home", "SOS-054": "Home & Car", "SOS-169": "Home & Car", "SOS-167": "Home Power Station", "SOS-168": "Car 12V"}
EXPECTED_VEHICLE_GROUPS = ("Battery & Power", "Tires & Roadside", "Snow & Ice", "Warmth & Shelter", "Lighting & Visibility", "First Aid & Escape", "Food & Water Prep", "Sanitation & Personal", "Organization & Tools")
ID = re.compile(r"^SOS-\d{3}[A-Z]?$")

def require(ok, message):
    if not ok:
        raise ValueError(message)

def read_tab(book, name, headers, offset=0):
    rows = [tuple(r[offset:offset+len(headers)]) for r in book[name].values]
    indexes = [i for i,r in enumerate(rows) if r == headers]
    require(len(indexes) == 1, f"{name}: expected exactly one matching header")
    out = []
    for r in rows[indexes[0]+1:]:
        if not any(x is not None for x in r):
            continue
        require(len(r) == len(headers) and isinstance(r[0], str) and ID.fullmatch(r[0]), f"{name}: malformed record {r[0]}")
        out.append(dict(zip(headers,r)))
    return out

def unique(records, desc):
    ids = [r["Product ID"] for r in records]
    require(len(ids) == len(set(ids)), f"{desc}: duplicate ID")
    return ids

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("workbook", type=Path)
    ap.add_argument("--internal-output", type=Path, required=True, help="Create a new internal JSON staging file, outside the website/repository")
    args = ap.parse_args()
    source = args.workbook.resolve()
    out = args.internal_output.resolve()
    require(not out.exists(), "Refusing to overwrite an existing staging file")
    require(not any((parent / ".git").exists() or (parent / "index.html").exists() and (parent / "js" / "sections.js").exists() for parent in out.parents), "Staging output must be outside the website/repository")
    book = load_workbook(source, read_only=True, data_only=True)
    require(book.sheetnames == ["Product review", "Vehicles", "Retailer link review"], "Unexpected workbook sheets")
    products = read_tab(book, "Product review", PRODUCT_HEADERS)
    vehicles = read_tab(book, "Vehicles", VEHICLE_HEADERS)
    links = read_tab(book, "Retailer link review", LINK_HEADERS, 1)
    pids, vids, lids = unique(products, "master"), unique(vehicles, "vehicle"), unique(links, "retailer")
    require(len(pids) == 120 and len(vids) == 47, "Unexpected catalog row counts")
    require(set(vids) <= set(pids), "Orphaned vehicle references")
    require(set(lids) == {"SOS-051", "SOS-158", "SOS-150"} and set(lids) <= set(pids), "Unexpected staged retailer IDs")
    require(Counter(r["Scope"] for r in products) == SCOPES, "Unexpected scope counts")
    require(tuple(dict.fromkeys(r["Vehicle category"] for r in vehicles)) == EXPECTED_VEHICLE_GROUPS, "Vehicle grouping changed")
    byid = {r["Product ID"]: r for r in products}
    require("SOS-149A" in byid and "SOS-083" not in byid, "Alphanumeric ID or retired class K ID violated")
    for k, placement in BLANKETS.items():
        require(k in byid and placement in byid[k]["Consolidation status"], f"Blanket placement mismatch: {k}")
    require(set(BLANKETS) & set(vids) == set(BLANKETS) - {"SOS-167"}, "Vehicle blanket placement mismatch")
    require("SOS-166" in byid and "SOS-050" in byid and "SOS-031" in byid and "SOS-032" in byid, "Distinct product identities missing")
    require("non-affiliate" in byid["SOS-076"]["Product / specification"].lower(), "Non-affiliate infant formula designation missing")
    # Every original record and row order is preserved. No retailer links are
    # promoted into the live product record, and no generic safety approval is inferred.
    for r in links:
        u = urlsplit(r["Candidate URL (not affiliate)"])
        require(r["Status"] == "Pending" and u.scheme == "https" and u.hostname == "www.amazon.com" and "tag=" not in u.query, f"Unexpected staged link: {r['Product ID']}")
    # Retain vehicle and master notes separately even when they differ.
    conflicts = [r["Product ID"] for r in vehicles if r["Product / specification"] != byid[r["Product ID"]]["Product / specification"]]
    stage = {
        "schema_version": 1, "publication": "internal-review-only", "affiliate_enabled": False,
        "source_sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
        "products": [{**r, "public_release": False, "retailer_activation": False} for r in products],
        "vehicle_references": vehicles,
        "retailer_link_candidates": [{**r, "final_destination": None, "affiliate_tag": None, "active": False} for r in links],
        "manual_reconciliation": {"vehicle_spec_differences": conflicts},
        "audit": {"unique_master_ids": len(pids), "resolved_vehicle_ids": len(vids), "pending_retailer_links": len(lids), "scope_counts": dict(SCOPES), "active_retailer_links": 0, "public_product_records": 0}
    }
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open("x", encoding="utf-8") as f:
        json.dump(stage, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(json.dumps(stage["audit"], indent=2))
    print("Vehicle spec differences remain for reconciliation:", len(conflicts))
    print("PASS: catalog staged internally; no public record or retailer activation.")
    book.close()

if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError) as e:
        print("FAIL:", e, file=sys.stderr)
        sys.exit(1)
