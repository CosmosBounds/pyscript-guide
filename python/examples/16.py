import json

saved = json.dumps({"supplies": 4})
print(saved)
print(json.loads(saved)["supplies"])
