#!/bin/zsh
# Install every workflow in ./workflows into ~/Library/Services and refresh Finder's Quick Actions.
set -euo pipefail
cd "${0:A:h}"
dest="$HOME/Library/Services"
mkdir -p "$dest"
for wf in workflows/*.workflow; do
  rsync -a --delete "$wf/" "$dest/${wf:t}/"
  echo "Installed ${wf:t:r}"
done
/System/Library/CoreServices/pbs -update
