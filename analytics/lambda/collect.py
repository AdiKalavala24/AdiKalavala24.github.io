import json, os, re, time
import boto3

table = boto3.resource("dynamodb").Table(os.environ["TABLE"])
ALLOWED = {"pageview", "project_open", "link_click", "resume_click"}


def handler(event, context):
  try:
    body = json.loads(event.get("body") or "{}")
  except ValueError:
    return {"statusCode": 400}
  name = body.get("e")
  if name not in ALLOWED:
    return {"statusCode": 400}
  target = re.sub(r"[^a-z0-9._:-]", "", str(body.get("t", "")).lower())[:60]
  ref = re.sub(r"[^a-z0-9_-]", "", str(body.get("r", "direct")).lower())[:24] or "direct"
  day = time.strftime("%Y-%m-%d", time.gmtime())
  # Only a counter is stored: no IP, user agent, or cookie.
  table.update_item(
    Key={"pk": f"{day}#{name}#{target}#{ref}"},
    UpdateExpression="ADD n :one SET d = :d, e = :e, tgt = :t, ref = :r",
    ExpressionAttributeValues={":one": 1, ":d": day, ":e": name, ":t": target, ":r": ref},
  )
  return {"statusCode": 204}
