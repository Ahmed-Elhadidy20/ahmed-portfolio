import json, urllib.request, urllib.error

PROJECT = "ahmed-portfolio-c1382"
KEY = "AIzaSyCqWQa_9LBT0MmEssUke7BMCdbC3ePB9bE"
BASE = f"https://firestore.googleapis.com/v1/projects/{PROJECT}/databases/(default)/documents"

def enc(value):
    if isinstance(value, str):
        return {"stringValue": value}
    if isinstance(value, bool):
        return {"booleanValue": value}
    if isinstance(value, int):
        return {"integerValue": str(value)}
    if isinstance(value, list):
        return {"arrayValue": {"values": [enc(v) for v in value]}}
    raise TypeError(type(value))

projects = json.load(open("scripts/projects.seed.json"))
for order, project in enumerate(projects):
    doc = dict(project)
    doc["order"] = order
    body = json.dumps({"fields": {k: enc(v) for k, v in doc.items() if k != "id"}}).encode()
    url = f"{BASE}/projects?documentId={project['id']}&key={KEY}"
    req = urllib.request.Request(url, data=body, method="POST", headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            print(project["id"], resp.status)
    except urllib.error.HTTPError as e:
        print(project["id"], "ERROR", e.code, e.read().decode()[:300])

with urllib.request.urlopen(f"{BASE}/projects?key={KEY}", timeout=30) as resp:
    data = json.load(resp)
print("docs:", len(data.get("documents", [])), [d["name"].split("/")[-1] for d in data.get("documents", [])])
