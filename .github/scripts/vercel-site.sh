#!/usr/bin/env bash
# Pauses or resumes the Vercel project behind the live site.
# Usage: vercel-site.sh pause|unpause
# Needs VERCEL_TOKEN (a repo secret) and VERCEL_PROJECT (the project name).
set -euo pipefail

action="$1"
api="https://api.vercel.com"
auth="Authorization: Bearer ${VERCEL_TOKEN:?Add the VERCEL_TOKEN secret first (repo Settings, Secrets and variables, Actions)}"

# GET a URL; saves the reply in body.json and the HTTP status in $code.
get() {
  code=$(curl -sS -o body.json -w '%{http_code}' -H "$auth" "$1")
}

# Find the project: first in the token's own account, then in each team it can see.
team=""
get "$api/v9/projects/$VERCEL_PROJECT"
if [ "$code" != "200" ]; then
  get "$api/v2/teams"
  [ "$code" = "200" ] || { echo "Vercel refused the token (HTTP $code). Check the VERCEL_TOKEN secret."; exit 1; }
  for t in $(jq -r '.teams[].id' body.json); do
    get "$api/v9/projects/$VERCEL_PROJECT?teamId=$t"
    if [ "$code" = "200" ]; then team="$t"; break; fi
  done
fi
[ "$code" = "200" ] || { echo "Could not find the Vercel project \"$VERCEL_PROJECT\" with this token."; exit 1; }
id=$(jq -r '.id' body.json)

query=""
[ -n "$team" ] && query="?teamId=$team"
code=$(curl -sS -o body.json -w '%{http_code}' -X POST -H "$auth" -H 'Content-Type: application/json' \
  "$api/v1/projects/$id/$action$query")
if [ "$code" != "200" ]; then
  echo "Vercel said no (HTTP $code):"
  jq -r '.error.message // .' body.json || cat body.json
  exit 1
fi
rm -f body.json

if [ "$action" = "pause" ]; then
  echo "Paused. Visitors now get a 503 page. Run \"Resume website\" to bring it back."
else
  echo "Resumed. Vercel says the site comes back within a few minutes."
fi
