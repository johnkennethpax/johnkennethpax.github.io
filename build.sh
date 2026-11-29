#!/usr/bin/env bash
# Builds resume.pdf from resume.tex. Requires TeX Live (pdflatex + latexmk).
set -euo pipefail
cd "$(dirname "$0")"
latexmk -pdf -interaction=nonstopmode -halt-on-error resume.tex
latexmk -c resume.tex
echo "Built resume.pdf"
