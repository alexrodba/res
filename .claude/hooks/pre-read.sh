#!/usr/bin/env bash
# Blocks Read/Grep on credential files and directories.
# Claude Code sends the tool call as JSON on stdin; exit 2 blocks it.
if ! TARGET=$(jq -r '.tool_input.file_path // .tool_input.path // ""'); then
  echo "BLOCKED: could not parse the hook input (is jq installed?)." >&2
  exit 2
fi

# Grep without a path searches the working directory.
[[ -z "$TARGET" ]] && exit 0

if [[ "$(basename "$TARGET")" =~ ^(\.env.*|\.netrc)$ ]] ||
  [[ "$TARGET" =~ (^|/)\.(ssh|aws|gnupg|kube|docker)(/|$) ]]; then
  echo "BLOCKED: $TARGET may hold credentials." >&2
  exit 2
fi
