#!/usr/bin/env python3
"""Rendert PDF-Seiten als PNG (für Folien, die nur Bilder/Screenshots enthalten).
Aufruf: python -I pdf_seiten_rendern.py <pdf> <ausgabeordner> [skalierung=1.2] [von-bis, z.B. 5-12]
"""
import sys, os
import pypdfium2 as pdfium
pdf = pdfium.PdfDocument(sys.argv[1])
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
scale = float(sys.argv[3]) if len(sys.argv) > 3 else 1.2
a, b = 1, len(pdf)
if len(sys.argv) > 4:
    a, b = map(int, sys.argv[4].split('-'))
for i in range(a - 1, min(b, len(pdf))):
    pdf[i].render(scale=scale).to_pil().save(os.path.join(out, f'seite_{i+1:02d}.png'))
print(len(pdf), 'Seiten gesamt')
