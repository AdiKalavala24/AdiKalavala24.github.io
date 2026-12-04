# Click analytics (AWS)

Anonymous counts only: event name, target, day, and an optional `?ref=` tag. No cookies, IPs or user agents are stored.

## Deploy
Needs the AWS CLI and SAM CLI, with credentials configured (`aws configure`).

    cd analytics
    sam build
    sam deploy --guided --stack-name portfolio-analytics

Copy the `CollectUrl` output into `ANALYTICS_URL` at the top of `../app.js`, then commit and push.

## See who clicked what
    python3 report.py <TableName output> 30

## Know which recruiter clicked
Give each person their own link: `https://adikalavala24.github.io/?ref=amazon`. Their clicks show up under `ref=amazon`.

## Cost guard
Throttled to 5 req/s (burst 20) with Lambda concurrency capped at 5, so bot traffic can't run up a bill. Add an AWS Budgets alert at $1 anyway.
