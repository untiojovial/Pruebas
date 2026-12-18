#!/usr/bin/env bash
# Descarga las fuentes primarias a research/fuentes/ y extrae su texto (necesario para verificar_citas.py).
set -uo pipefail
cd "$(dirname "$0")/../research" && mkdir -p fuentes/{magisterio,tomas,datos} && cd fuentes
txt(){ python3 -I -c "
import re,html,sys; t=open(sys.argv[1],encoding='utf-8',errors='replace').read()
t=re.sub(r'(?is)<(script|style).*?</\1>',' ',t); t=re.sub(r'<br\s*/?>|</p>|</div>|</h\d>','\n',t); t=re.sub(r'<[^>]+>',' ',t); t=html.unescape(t)
t=re.sub(r'[ \t]+',' ',t); open(sys.argv[2],'w').write(re.sub(r'\n\s*\n+','\n\n',t))" "$1" "$2"; }
get(){ curl -sfL --max-time 300 -A "Mozilla/5.0" -o "$1" "$2" && echo "✓ $1" || echo "✗ $1 ($2)"; }
get C1_outline_of_sanity.pdf https://www.shu.edu/documents/1927-GK-Chesterton-The-Outline-of-Sanity.pdf && pdftotext -layout C1_outline_of_sanity.pdf C1_outline_of_sanity.txt
for p in "C2_whats_wrong https://www.gutenberg.org/cache/epub/1717/pg1717-images.html" "B1_servile_state https://www.gutenberg.org/cache/epub/64882/pg64882-images.html" \
  "B2_property https://distributistreview.com/archive/property" "B3_differential_tax https://distributistreview.com/archive/the-differential-tax" \
  "B4_restoration https://distributistreview.com/archive/the-restoration-of-property" "L1_locke https://www.gutenberg.org/files/7370/7370-h/7370-h.htm" \
  "UK_nmw1998_s1 https://www.legislation.gov.uk/ukpga/1998/39/section/1" "UK_tulrca1992_s236 https://www.legislation.gov.uk/ukpga/1992/52/section/236" \
  "GH_greaney https://just3rdway.blogspot.com/2010/02/?m=0"; do set -- $p; get "$1.html" "$2" && txt "$1.html" "$1.txt"; done
V=https://www.vatican.va
for p in "QA $V/content/pius-xi/es/encyclicals/documents/hf_p-xi_enc_19310515_quadragesimo-anno.html" "MM $V/content/john-xxiii/es/encyclicals/documents/hf_j-xxiii_enc_15051961_mater.html" \
  "GS $V/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651207_gaudium-et-spes_sp.html" "LE $V/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_14091981_laborem-exercens.html" \
  "CA $V/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_01051991_centesimus-annus.html" "CDSI $V/roman_curia/pontifical_councils/justpeace/documents/rc_pc_justpeace_doc_20060526_compendio-dott-soc_sp.html" \
  "CEC2 $V/archive/catechism_sp/p3s2c2a7_sp.html" "DCE $V/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20051225_deus-caritas-est.html" \
  "HCH4 $V/archive/ESL0506/_PWV.HTM" "HCH5 $V/archive/ESL0506/_PWW.HTM"; do set -- $p; get "magisterio/$1.html" "$2" && txt "magisterio/$1.html" "magisterio/$1.txt"; done
for p in sth2006 sth2095 sth3057 sth3061 sth3109; do get "tomas/$p.html" "https://www.corpusthomisticum.org/$p.html" && txt "tomas/$p.html" "tomas/$p.txt"; done
get datos/ecb.html "https://www.ecb.europa.eu/press/pr/date/2024/html/ecb.pr240108~ae6f7ef287.en.html"
get datos/bde.pdf "https://www.bde.es/f/webbe/SES/Secciones/Publicaciones/PublicacionesSeriadas/DocumentosOcasionales/26/Fich/do2610.pdf" && pdftotext -layout datos/bde.pdf datos/bde.txt
