#!/bin/sh
# Makes the WebP photographs the pages load and the AV1 cut of the hero film.
# Needs cwebp (libwebp) and FFmpeg with libsvtav1. Run from anywhere: sh scripts/optimise-media.sh
#
# Photographs. To add or replace one, put the new JPEG or PNG in public/media/ under the name the
# pages use (hw-hero.jpg for /media/hw-hero.webp) and run this. It writes <name>.webp at full size
# and the smaller copies the pages ask for (sizes, below), then DELETES the JPEG or PNG, so keep the
# original somewhere else. With no JPEG or PNG beside it, a missing or out-of-date smaller copy is
# remade from <name>.webp.
#
# Article covers are the exception: articles/<slug>-cover.jpg stays, because the article's front matter
# names it: its share image is drawn from it and search engines read it, and not all of them take
# WebP. The pages load the WebP copies written beside it.
#
# The film: an -av1.mp4 is encoded when it is missing or older than its MP4. To force a new one,
# delete it.
set -eu
cd "$(dirname "$0")/../public/media"

QUALITY=80

# The widths a photograph is also needed at, besides its own: the srcset of the page that shows it.
sizes() {
  case $1 in
    hw-arms | hw-kits | hw-edge | hw-lab) echo 800 360 160 ;;
    ac-bootcamps) echo 1200 800 ;;
    pf-*) echo 600 ;;
    ac-* | hw-*) echo 1200 ;;
    tile-*) echo 800 ;;
    hero-reel) echo 1200 ;;
    hero-reel-tall) echo 540 ;;
    articles/*-cover) echo 960 640 ;;
    shop/*) echo 480 ;;
  esac
}

# source, width (0 keeps the source's), output
encode() {
  if [ "$2" -gt 0 ]; then
    cwebp -quiet -mt -m 6 -sharp_yuv -metadata none -q "$QUALITY" -resize "$2" 0 "$1" -o "$3"
  else
    cwebp -quiet -mt -m 6 -sharp_yuv -metadata none -q "$QUALITY" "$1" -o "$3"
  fi
}

# true when the second file is missing or older than the first
stale() { [ ! -e "$2" ] || [ "$1" -nt "$2" ]; }

seen=' '
for file in *.jpg *.png *.webp articles/*.jpg articles/*.png articles/*.webp \
  shop/*.jpg shop/*.png shop/*.webp; do
  [ -e "$file" ] || continue
  name=${file%.*}
  # a smaller copy (hw-arms-360) is made from its photograph, never on its own
  case ${name##*-} in '' | *[!0-9]*) ;; *) continue ;; esac
  case $seen in *" $name "*) continue ;; esac
  seen="$seen$name "

  if [ -e "$name.jpg" ]; then src=$name.jpg
  elif [ -e "$name.png" ]; then src=$name.png
  else src=$name.webp
  fi

  if [ "$src" != "$name.webp" ]; then encode "$src" 0 "$name.webp"; fi
  for width in $(sizes "$name"); do
    if [ "$src" != "$name.webp" ] || stale "$src" "$name-$width.webp"; then
      encode "$src" "$width" "$name-$width.webp"
    fi
    rm -f "$name-$width.jpg" "$name-$width.png"
  done
  case $name in
    articles/*-cover) ;;
    *) if [ "$src" != "$name.webp" ]; then rm "$src"; fi ;;
  esac
  echo "$name.webp"
done

encode_reel() {
  stale "$1.mp4" "$1-av1.mp4" || return 0
  ffmpeg -nostdin -loglevel error -y -i "$1.mp4" -vf "scale=$2:-2:flags=lanczos" \
    -c:v libsvtav1 -crf 32 -preset 6 -svtav1-params lp=4 -g 70 -an -movflags +faststart "$1-av1.mp4"
  echo "$1-av1.mp4"
}

encode_reel hero-reel 1920
encode_reel hero-reel-tall 810
