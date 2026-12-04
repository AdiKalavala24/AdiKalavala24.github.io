"""Print click counts. Usage: python3 report.py <table-name> [days]"""
import sys, time
from collections import defaultdict
import boto3

table = boto3.resource("dynamodb").Table(sys.argv[1])
days = int(sys.argv[2]) if len(sys.argv) > 2 else 30
cutoff = time.strftime("%Y-%m-%d", time.gmtime(time.time() - days * 86400))
totals = defaultdict(int)
kw = {}
while True:
  r = table.scan(**kw)
  for i in r["Items"]:
    if i["d"] >= cutoff:
      totals[(i["e"], i["tgt"], i["ref"])] += int(i["n"])
  if "LastEvaluatedKey" not in r:
    break
  kw["ExclusiveStartKey"] = r["LastEvaluatedKey"]
for (e, t, ref), n in sorted(totals.items(), key=lambda x: -x[1]):
  print(f"{n:5d}  {e:13s} {t or '-':32s} ref={ref}")
