#!/usr/bin/env bash
# Fontes e ícones usados pelo site (rodar só quando a lista de ícones mudar)
set -e
cd "$(dirname "$0")/.."
F=node_modules/@fontsource-variable
cp $F/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2 fonts/hanken.woff2
cp $F/source-serif-4/files/source-serif-4-latin-wght-normal.woff2 fonts/serif.woff2
cp $F/source-serif-4/files/source-serif-4-latin-wght-italic.woff2 fonts/serif-i.woff2
ICONS="lightbulb warning history_edu experiment function fact_check touch_app calculate content_copy tune schedule toc check_circle arrow_forward open_in_new edit_note search format_size menu menu_book close keyboard_arrow_down keyboard_arrow_up radio_button_unchecked cancel play_arrow pause restart_alt text_increase text_decrease"
node -e '
const fs=require("fs");const css=fs.readFileSync("node_modules/material-symbols/index.d.ts","utf8");
for(const i of process.argv[1].split(" ")) if(!css.includes(`"${i}"`)) console.error("ícone não existe:",i)' "$ICONS"
python3 scripts/icons.py "$ICONS"
sed 's#url(fonts/#url(../fonts/katex/#g; s#,url([^)]*\.woff) format("woff")##g; s#,url([^)]*\.ttf) format("truetype")##g' node_modules/katex/dist/katex.min.css > css/katex.css
mkdir -p fonts/katex && cp node_modules/katex/dist/fonts/*.woff2 fonts/katex/
ls -la fonts
