#!/usr/bin/env bash
# Builds both resume versions from src/resume.tex into dist/.
# Requires TeX Live (pdflatex + latexmk).
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist
build() {  # $1 = output name, $2 = withphoto flag (0/1)
  latexmk -pdf -interaction=nonstopmode -halt-on-error \
    -outdir=build -jobname="$1" -usepretex="\def\withphoto{$2}" src/resume.tex
  cp "build/$1.pdf" "dist/$1.pdf"
  echo "Built dist/$1.pdf"
}
build John_Kenneth_Paco_Resume 0
build John_Kenneth_Paco_Resume_Photo 1
