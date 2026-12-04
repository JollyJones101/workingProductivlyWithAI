#!/usr/bin/env sh
# Bouwt een SCORM 1.2-pakket voor één hoofdstuk.
# Gebruik: ./scorm/build.sh <hoofdstuk/scorm> <cursus-id> <titel> <zip-naam>
# Voorbeeld: ./scorm/build.sh Ch2/scorm ch2WerkenInVsCodeEnZed "Werken in VS Code en Zed" ch2WerkenInVsCodeEnZedScorm.zip
set -eu

if [ "$#" -lt 4 ]; then
  echo "Gebruik: $0 <hoofdstuk/scorm> <cursus-id> <titel> <zip-naam>" >&2
  exit 1
fi

DIR="$(cd "$1" && pwd)"
ID="$2"
TITLE="$3"
ZIPNAME="$4"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATE="$ROOT/scorm/template/package"
PKG="$DIR/package"

if [ ! -f "$PKG/assets/content.js" ]; then
  echo "Ontbreekt: $PKG/assets/content.js" >&2
  exit 1
fi

mkdir -p "$PKG/assets" "$PKG/downloads"
cp "$TEMPLATE/index.html" "$PKG/index.html"
cp "$TEMPLATE/assets/style.css" "$PKG/assets/style.css"
cp "$TEMPLATE/assets/scormApi.js" "$PKG/assets/scormApi.js"
cp "$TEMPLATE/assets/engine.js" "$PKG/assets/engine.js"

xml_escape() {
  printf '%s' "$1" | sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g'
}

ID_ESC="$(xml_escape "$ID")"
TITLE_ESC="$(xml_escape "$TITLE")"
MANIFEST="$PKG/imsmanifest.xml"

{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo "<manifest identifier=\"$ID_ESC\" version=\"1.2\""
  echo '  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"'
  echo '  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"'
  echo '  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"'
  echo '  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd'
  echo '                      http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd'
  echo '                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">'
  echo '  <metadata>'
  echo '    <schema>ADL SCORM</schema>'
  echo '    <schemaversion>1.2</schemaversion>'
  echo '  </metadata>'
  echo "  <organizations default=\"${ID_ESC}Org\">"
  echo "    <organization identifier=\"${ID_ESC}Org\">"
  echo "      <title>$TITLE_ESC</title>"
  echo "      <item identifier=\"item${ID_ESC}\" identifierref=\"res${ID_ESC}\">"
  echo "        <title>$TITLE_ESC</title>"
  echo '      </item>'
  echo '    </organization>'
  echo '  </organizations>'
  echo '  <resources>'
  echo "    <resource identifier=\"res${ID_ESC}\" type=\"webcontent\" adlcp:scormtype=\"sco\" href=\"index.html\">"
  echo '      <file href="index.html"/>'
  echo '      <file href="assets/style.css"/>'
  echo '      <file href="assets/scormApi.js"/>'
  echo '      <file href="assets/engine.js"/>'
  echo '      <file href="assets/content.js"/>'
  for f in "$PKG"/downloads/*; do
    [ -e "$f" ] || continue
    echo "      <file href=\"downloads/$(basename "$f")\"/>"
  done
  echo '    </resource>'
  echo '  </resources>'
  echo '</manifest>'
} > "$MANIFEST"

ZIP="$DIR/$ZIPNAME"
(cd "$PKG" && zip -r -FS -X "$ZIP" imsmanifest.xml index.html assets downloads >/dev/null)
echo "Gebouwd: $ZIP"
