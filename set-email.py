#!/usr/bin/env python3
"""Fill in your public contact address.  Usage: python3 set-email.py YOUR_ADDRESS"""
import pathlib
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", sys.argv[1]):
    sys.exit(__doc__)
page = pathlib.Path(__file__).with_name("index.html")
text = page.read_text(encoding="utf-8")
count = text.count("EMAIL_PLACEHOLDER")
if not count:
    sys.exit("No placeholder found. The address is already set; edit index.html to change it.")
page.write_text(text.replace("EMAIL_PLACEHOLDER", sys.argv[1]), encoding="utf-8")
print(f"Updated {count} places in index.html")
