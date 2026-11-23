#!/usr/bin/env bash
# Alternative to Boards → Import Work Items (CSV). Run only AFTER Paul's sign-in (az login / az devops login).
# Usage: ORG_URL=https://dev.azure.com/<org> ./seed/seed-work-items.sh
set -euo pipefail
: "${ORG_URL:?set ORG_URL=https://dev.azure.com/<org>}"
PROJECT=az401-demo
python3 - "$ORG_URL" "$PROJECT" <<'PY'
import json, subprocess, sys
org, proj = sys.argv[1], sys.argv[2]
for w in json.load(open('seed/work-items.json'))['workItems']:
    args = ['az','boards','work-item','create','--org',org,'--project',proj,'--type',w['Work Item Type'],
            '--title',w['Title'],'--description',w['Description'],
            '--fields',f"Microsoft.VSTS.Common.Priority={w['Priority']}",f"System.Tags={w['Tags']}",'-o','none']
    subprocess.run(args, check=True)
    print('created:', w['Work Item Type'], '-', w['Title'])
PY
echo "Note: set the Bug's State to Active in the UI if it was created as New."
