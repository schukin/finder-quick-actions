#!/bin/zsh
# Install every workflow in ./workflows into ~/Library/Services and refresh Finder's Quick Actions.
set -euo pipefail
cd "${0:A:h}"
dest="$HOME/Library/Services"
mkdir -p "$dest"
for wf in workflows/*.workflow; do
  rsync -a --delete "$wf/" "$dest/${wf:t}/"
  # Scripts that read API keys load them from a private copy of the repo's .env.
  if grep -qs FIREFLIES_API_KEY "$wf"/Contents/Resources/*; then
    if [[ -f .env ]]; then install -m 600 .env "$dest/${wf:t}/Contents/Resources/.env"
    else echo "Warning: no .env; ${wf:t:r} needs FIREFLIES_API_KEY" >&2; fi
  fi
  # Copied bundles (unlike ones saved from Automator) start disabled in Finder's
  # context menu; enable them the way System Settings > Keyboard Shortcuts > Services does.
  defaults write pbs NSServicesStatus -dict-add "\"(null) - ${wf:t:r} - runWorkflowAsService\"" \
    '<dict><key>presentation_modes</key><dict>
       <key>ContextMenu</key><true/><key>FinderPreview</key><true/>
       <key>ServicesMenu</key><true/><key>TouchBar</key><false/>
     </dict></dict>'
  echo "Installed ${wf:t:r}"
done
/System/Library/CoreServices/pbs -update
