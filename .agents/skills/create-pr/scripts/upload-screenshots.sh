#!/usr/bin/env bash
# Usage: upload-screenshots.sh [--branch name] AR-1234 before-x.png after-x.png [...]
set -euo pipefail

slug=drivenets/design-system
branch=pr-screenshots
while [ $# -gt 0 ]; do
	case $1 in
		--branch)
			branch=$2
			shift 2
			;;
		*) break ;;
	esac
done

if [ $# -lt 2 ]; then
	echo "Usage: $0 [--branch name] AR-XXXX <file.png> [file.png ...]" >&2
	exit 1
fi

ticket=$1
shift
origin_url=$(git remote get-url origin)
# Same host and auth as origin (SSH, HTTPS or the cloud git proxy), also when origin is a fork.
remote=$(sed -E "s#[^/:]+/[^/]+/?\$#${slug}#" <<<"$origin_url")

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export GIT_INDEX_FILE=$tmp/index

parent=
if git fetch -q "$remote" "$branch" 2>/dev/null; then
	parent=$(git rev-parse FETCH_HEAD)
	git read-tree "$parent"
else
	git read-tree --empty
fi

for file in "$@"; do
	blob=$(git hash-object -w "$file")
	git update-index --add --cacheinfo 100644 "$blob" "$ticket/$(basename "$file")"
done

tree=$(git write-tree)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "chore: add $ticket screenshots [$ticket]")
git push -q "$remote" "${commit}:refs/heads/${branch}"

for file in "$@"; do
	echo "https://raw.githubusercontent.com/${slug}/${commit}/${ticket}/$(basename "$file")"
done
