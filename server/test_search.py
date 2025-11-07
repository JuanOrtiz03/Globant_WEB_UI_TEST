import urllib.request
import json

def fetch(url):
    with urllib.request.urlopen(url, timeout=5) as resp:
        return json.load(resp)

base = 'http://127.0.0.1:5000/api/contacts/search'
queries = [('', 'none'), ('?prefix=E', 'prefix=E'), ('?prefix=J&only_prefix=true', 'prefix=J only_prefix')]

for q, label in queries:
    url = base + q
    try:
        data = fetch(url)
        total = data.get('total')
        results = data.get('results', [])
        names = [c.get('name') for c in results[:5]]
        print(f"Query: {label} -> total={total}, returned={len(results)}, sample={names}")
    except Exception as e:
        print(f"Query: {label} failed: {e}")
