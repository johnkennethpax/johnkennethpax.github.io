# Resume

Resume of John Kenneth S. Paco, Electrical Engineering student.

| Path | Contents |
| --- | --- |
| `src/resume.tex` | LaTeX source for both versions (edit this) |
| `src/photo.jpg` | Headshot used by the photo version |
| `dist/John_Kenneth_Paco_Resume.pdf` | Compiled PDF, no photo |
| `dist/John_Kenneth_Paco_Resume_Photo.pdf` | Compiled PDF, with photo |
| `build.sh` | Local build script |

`.github/workflows/resume-pdf.yml` at the repository root rebuilds the PDFs on every push that changes the source, and the portfolio site serves them at `/John_Kenneth_Paco_Resume.pdf` and `/John_Kenneth_Paco_Resume_Photo.pdf`.

## Build locally

Requires TeX Live (`pdflatex`, `latexmk`).

```bash
./resume-latex/build.sh
```

In Overleaf, upload `photo.jpg` and change `\providecommand{\withphoto}{0}` to `{1}` at the top of the file for the photo version.
