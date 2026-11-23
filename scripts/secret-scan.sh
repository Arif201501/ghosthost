#!/usr/bin/env bash
# Secret scan for GhostHost — run with `npm run scan-secrets`.
# The repo is designed to contain no secrets at all (no API keys, no
# accounts, no servers). This script proves it: exit 0 = clean, exit 1 =
# a secret-looking pattern was found. The hook `no-secrets-at-turn-end`
# (.kiro/hooks/verify-and-guard.json) runs it at the end of every agent turn.
set -euo pipefail
cd "$(dirname "$0")/.."

PATTERNS=(
  'sk-[A-Za-z0-9]{20,}'            # OpenAI-style keys
  'sk-ant-[A-Za-z0-9-]{10,}'       # Anthropic keys
  'AKIA[0-9A-Z]{16}'               # AWS access keys
  'ghp_[A-Za-z0-9]{20,}'           # GitHub personal tokens
  'gho_[A-Za-z0-9]{20,}'           # GitHub OAuth tokens
  'xox[baprs]-[A-Za-z0-9-]{10,}'   # Slack tokens
  '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----'
  'AIza[0-9A-Za-z_-]{35}'          # Google API keys
  '[A-Za-z0-9_-]{24}\.[A-Za-z0-9_-]{6}\.[A-Za-z0-9_-]{27}' # JWT-ish
)

found=0
for pat in "${PATTERNS[@]}"; do
  if grep -rInE -e "$pat" --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.git \
      --exclude=secret-scan.sh . ; then
    echo "^^ SECRET PATTERN MATCH: $pat"
    found=1
  fi
done

# Generic assignments (api_key / secret / token = "value") — but ignore the
# words "No API keys" in docs/UI copy and the hook/script self-references.
if grep -rInE --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.git \
    --exclude=secret-scan.sh --exclude-dir=scripts \
    '(api[_-]?key|secret|passwd|token)[[:space:]]*[:=][[:space:]]*["'"'"'][^"'"'"']{8,}' . \
    | grep -viE 'no api keys|no secrets|no .* key' ; then
  echo '^^ GENERIC SECRET ASSIGNMENT MATCH (see above)'
  found=1
fi

if [ "$found" -eq 1 ]; then
  echo 'SECRET SCAN: FAILED — remove the secret before committing.'
  exit 1
fi
echo 'SECRET SCAN: clean — no secrets in the repo.'
