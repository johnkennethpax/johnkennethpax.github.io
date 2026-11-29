#!/usr/bin/env bash
# Builds dist/John_Kenneth_Paco_Resume.pdf from src/resume.tex.
# Requires TeX Live (pdflatex + latexmk).
set -euo pipefail
cd "$(dirname "$0")"
NAME="John_Kenneth_Paco_Resume"
latexmk -pdf -interaction=nonstopmode -halt-on-error \
  -outdir=build -jobname="$NAME" src/resume.tex
mkdir -p dist
cp "build/$NAME.pdf" "dist/$NAME.pdf"
echo "Built dist/$NAME.pdf"
