import json, urllib.request, urllib.error
PROJECT = "ahmed-portfolio-c1382"
KEY = "AIzaSyCqWQa_9LBT0MmEssUke7BMCdbC3ePB9bE"
BASE = f"https://firestore.googleapis.com/v1/projects/{PROJECT}/databases/(default)/documents"
payload = json.load(open("scripts/projects.payload.json"))
for i, pid in enumerate(payload):
    fields = dict(payload[pid]["fields"])
    fields["order"] = {"integerValue": str(i)}
    body = json.dumps({"fields": fields}).encode()
    url = f"{BASE}/projects/{pid}?key={KEY}"
    req = urllib.request.Request(url, data=body, method="PATCH", headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(pid, r.status)
    except urllib.error.HTTPError as e:
        print(pid, "ERROR", e.code, e.read().decode()[:160])
with urllib.request.urlopen(f"{BASE}/projects?key={KEY}", timeout=30) as r:
    data = json.load(r)
docs = data.get("documents", [])
print("docs:", len(docs), [(d["name"].split("/")[-1], d["fields"].get("order", {}).get("integerValue")) for d in docs])
