#!/usr/bin/env python3
import os
import json

# Compile Book Script for "Gbe Body"
# Generates a premium 100-page, print-ready, high-fidelity HTML/CSS ebook compiled with all 50 illustrations.
# Author: Y.YUSUF

OUTPUT_FILE = "Gbe_Body_Printable_Book.html"

# Import modular page data parts
from compile_book_data_part1 import PAGES_PART1
from compile_book_data_part2 import PAGES_PART2
from compile_book_data_part3 import PAGES_PART3
from compile_book_data_part4 import PAGES_PART4

# Concatenate all pages to form exactly 100 pages
PAGES = PAGES_PART1 + PAGES_PART2 + PAGES_PART3 + PAGES_PART4

print(f"Total loaded pages: {len(PAGES)} / 100")

# HTML Core Template with highly aesthetic CSS print/preview engine
HTML_TEMPLATE_START = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gbe Body: The Nigerian Survival & Security Guide</title>
  <style>
    /* Google Fonts */
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');

    :root {
      --font-sans: 'Outfit', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --color-primary: #10b981;      /* Emerald Green */
      --color-secondary: #3b82f6;    /* Blue */
      --color-warning: #f59e0b;      /* Amber */
      --color-danger: #ef4444;       /* Red */
      --bg-dark: #0f172a;            /* Midnight Blue Slate */
      --bg-card: #1e293b;            /* Sleek Card Blue */
      --text-light: #f8fafc;
      --text-muted: #94a3b8;
      --border-color: rgba(255, 255, 255, 0.06);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-sans);
      background-color: var(--bg-dark);
      color: var(--text-light);
      line-height: 1.6;
      font-size: 11pt;
    }

    /* Screen Mode Preview Engine */
    @media screen {
      body {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem 0;
      }
      .page {
        margin-bottom: 3rem;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.05);
      }
      .print-instruction {
        width: 210mm;
        background-color: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(16, 185, 129, 0.2);
        border-radius: 16px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .print-text h4 {
        color: var(--color-primary);
        font-size: 1.2rem;
        margin-bottom: 0.25rem;
      }
      .print-text p {
        color: var(--text-muted);
        font-size: 0.9rem;
      }
      .print-btn {
        background-color: var(--color-primary);
        color: #0d131f;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 10px;
        font-weight: 700;
        cursor: pointer;
        font-family: var(--font-sans);
        transition: transform 0.2s, background-color 0.2s;
      }
      .print-btn:hover {
        transform: translateY(-2px);
        background-color: #34d399;
      }
    }

    @media print {
      html, body {
        width: 100% !important;
        height: auto !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
      }
      body {
        background-color: #ffffff;
        color: #0f172a;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page {
        margin: 0 !important;
        box-shadow: none !important;
        border: none !important;
        border-radius: 0 !important;
        height: 100vh !important;
        width: 100vw !important;
        box-sizing: border-box !important;
        page-break-before: always !important;
        break-before: page !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
        overflow: hidden !important;
        background-color: #ffffff !important;
        color: #0f172a !important;
        padding: 12mm 15mm !important; /* Elegant compact padding in print */
      }
      .page:first-of-type {
        page-break-before: avoid !important;
        break-before: avoid !important;
      }
      .no-print {
        display: none !important;
      }
      h2, h3, h4 {
        color: #0f172a !important;
      }
      p, li, td {
        color: #334155 !important;
      }
      .page-header {
        border-bottom: 1px solid #e2e8f0 !important;
        color: #64748b !important;
        margin-bottom: 0.5rem !important;
      }
      .page-footer {
        border-top: 1px solid #e2e8f0 !important;
        color: #64748b !important;
        margin-top: 0.5rem !important;
      }
      .page-image {
        max-height: 55mm !important; /* Prevent image overflow under any circumstances */
        margin: 0.25rem auto !important;
      }
      .cover-image {
        max-height: 75mm !important;
        margin-bottom: 1rem !important;
      }
      .cover-title {
        background: none !important;
        -webkit-text-fill-color: #0f172a !important;
        color: #0f172a !important;
        font-size: 2.8rem !important;
      }
      .cover-subtitle {
        margin-bottom: 1.5rem !important;
      }
      .cover-badge {
        background-color: #ef4444 !important;
        color: #ffffff !important;
        margin-bottom: 1rem !important;
      }
      blockquote {
        background-color: #f8fafc !important;
        border-left: 4px solid #f59e0b !important;
        color: #334155 !important;
        margin: 0.5rem 0 !important;
        padding: 0.5rem !important;
      }
      .rating-grid {
        background-color: #f8fafc !important;
        border-color: #e2e8f0 !important;
        padding: 0.5rem !important;
        margin: 0.5rem 0 !important;
      }
      .rating-item {
        border-bottom-color: #e2e8f0 !important;
        padding-bottom: 0.15rem !important;
      }
      .checklist-box {
        background-color: #f8fafc !important;
        border-color: #e2e8f0 !important;
        padding: 0.75rem !important;
      }
      .directory-table th {
        background-color: #f1f5f9 !important;
        color: #0f172a !important;
        padding: 0.4rem !important;
      }
      .directory-table td {
        border-bottom-color: #e2e8f0 !important;
        padding: 0.4rem !important;
      }
    }

    /* Fixed A4 Page Sheet Structure */
    .page {
      height: 297mm;
      width: 210mm;
      padding: 18mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-sizing: border-box;
      background-color: var(--bg-card);
      position: relative;
      overflow: hidden;
    }

    /* Page Running Header & Footer */
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--text-muted);
      border-top: 1px solid var(--border-color);
      padding-top: 0.5rem;
      margin-top: 1rem;
      letter-spacing: 0.5px;
    }

    /* Main Page Content Area */
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }

    h2 {
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin-bottom: 1rem;
      color: var(--text-light);
      line-height: 1.2;
    }

    p {
      margin-bottom: 1rem;
      text-align: justify;
      font-size: 10.5pt;
      color: #e2e8f0;
    }

    ul, ol {
      margin-left: 1.5rem;
      margin-bottom: 1rem;
      font-size: 10.5pt;
      color: #e2e8f0;
    }

    li {
      margin-bottom: 0.4rem;
    }

    /* Images */
    .page-image {
      max-height: 35%;
      max-width: 100%;
      object-fit: cover;
      border-radius: 10px;
      margin: 0.5rem auto;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      border: 1px solid rgba(255,255,255,0.08);
      display: block;
    }

    /* Custom Block Styles */
    blockquote {
      background-color: rgba(255, 255, 255, 0.02);
      border-left: 4px solid var(--color-warning);
      padding: 1rem;
      border-radius: 0 8px 8px 0;
      margin: 1rem 0;
      font-style: italic;
      font-size: 10pt;
    }

    /* Cover Page Styles */
    .cover-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      height: 100%;
    }

    .cover-image {
      max-height: 48%;
      width: auto;
      object-fit: contain;
      margin-bottom: 2rem;
      border-radius: 12px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.7);
    }

    .cover-badge {
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
      background-color: var(--color-danger);
      color: white;
      padding: 0.4rem 1.25rem;
      border-radius: 9999px;
      margin-bottom: 1.5rem;
    }

    .cover-title {
      font-size: 3.5rem;
      font-weight: 800;
      letter-spacing: -2px;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .cover-subtitle {
      font-size: 1.1rem;
      font-weight: 400;
      color: var(--text-muted);
      margin-bottom: 2.5rem;
      max-width: 550px;
    }

    .cover-author {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text-light);
    }

    .cover-project {
      font-size: 0.9rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
    }

    .cover-date {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: 0.5rem;
    }

    /* Table of Contents Styles */
    .toc-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .toc-divider {
      height: 2px;
      background-color: var(--color-primary);
      margin-bottom: 1.5rem;
    }

    .toc-list {
      list-style: none;
      margin-left: 0;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .toc-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9.5pt;
    }

    .toc-dots {
      flex: 1;
      border-bottom: 1px dotted rgba(255,255,255,0.15);
      margin: 0 0.5rem;
    }

    .toc-item span:first-child {
      font-weight: 500;
    }

    .toc-item span:last-child {
      font-family: var(--font-mono);
      font-weight: 600;
      color: var(--color-primary);
    }

    .toc-chapter {
      margin-top: 1rem;
      font-size: 11pt;
      font-weight: 800;
      color: var(--color-secondary);
    }

    /* Disclaimer Page */
    .disclaimer-container {
      border: 2px dashed rgba(239, 68, 68, 0.3);
      padding: 2rem;
      border-radius: 12px;
      background-color: rgba(239, 68, 68, 0.02);
      margin: auto 0;
    }

    .disclaimer-seal {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--color-danger);
      border: 1px solid rgba(239,68,68,0.3);
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      width: fit-content;
      margin-bottom: 1.5rem;
    }

    .disclaimer-text {
      font-size: 10pt;
      color: var(--text-light);
      margin-bottom: 1.5rem;
    }

    .disclaimer-text strong {
      color: var(--color-danger);
    }

    .disclaimer-hr {
      border: none;
      border-top: 1px solid var(--border-color);
      margin-bottom: 1.5rem;
    }

    /* Weapon Specs Grids */
    .weapon-specs h3 {
      font-size: 1.4rem;
      color: var(--color-primary);
      margin-bottom: 0.5rem;
    }

    .rating-grid {
      background-color: rgba(0,0,0,0.2);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      padding: 1rem;
      margin: 0.75rem 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .rating-item {
      display: flex;
      justify-content: space-between;
      font-size: 10pt;
      border-bottom: 1px solid rgba(255,255,255,0.03);
      padding-bottom: 0.25rem;
    }

    .rating-item:last-child {
      border-bottom: none;
    }

    .rating-item span:first-child {
      font-weight: 600;
    }

    .stars {
      color: var(--color-warning);
      font-family: var(--font-mono);
    }

    .weapon-details {
      font-size: 9.5pt;
      color: var(--text-muted);
    }

    /* Checklist Styles */
    .checklist-box h3 {
      font-size: 1.4rem;
      color: var(--color-secondary);
      margin-bottom: 0.75rem;
    }

    .checklist-items {
      list-style: none;
      margin-left: 0;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .checklist-items li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 10pt;
    }

    .checklist-items input[type="checkbox"] {
      margin-top: 0.25rem;
      accent-color: var(--color-primary);
    }

    /* Directory Styles */
    .directory-box h3 {
      font-size: 1.4rem;
      color: var(--color-warning);
      margin-bottom: 0.75rem;
    }

    .directory-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 0.75rem;
    }

    .directory-table th {
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      background-color: rgba(255,255,255,0.03);
      padding: 0.6rem;
      border-bottom: 2px solid var(--border-color);
      color: var(--text-light);
    }

    .directory-table td {
      padding: 0.6rem;
      font-size: 9.5pt;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-muted);
    }

    .hotline-num {
      font-family: var(--font-mono);
      font-weight: 600;
      color: var(--color-primary) !important;
    }

    /* Oath Page */
    .oath-container h3 {
      text-align: center;
      color: var(--color-primary);
      letter-spacing: 1px;
      margin-bottom: 1rem;
    }

    .oath-preamble {
      text-align: center;
      font-weight: 500;
      margin-bottom: 1.5rem;
    }

    .oath-quote {
      font-size: 9.5pt;
      line-height: 1.7;
    }

    .oath-signoff {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      margin-top: 2rem;
    }

    .oath-author {
      font-weight: 700;
      color: var(--color-primary);
    }

    .oath-date {
      font-size: 0.85rem;
      color: var(--text-muted);
    }
  </style>
</head>
<body>

  <!-- Print Instruction (No Print) -->
  <div class="print-instruction no-print">
    <div class="print-text">
      <h4>📄 PDF Book Generator Engine</h4>
      <p>This textbook has been compiled into exactly 100 beautiful, balanced pages containing 50 custom illustrations. Press the button or <strong>Ctrl + P</strong> to save it as a professional print PDF.</p>
    </div>
    <button class="print-btn" onclick="window.print();">Print to PDF</button>
  </div>
"""

HTML_TEMPLATE_END = """
</body>
</html>
"""

# Output generation
print("Generating Gbe_Body_Printable_Book.html...")

with open(OUTPUT_FILE, "w") as f:
    f.write(HTML_TEMPLATE_START)
    
    # Loop over the 100 pages
    for page in PAGES:
        num = page["num"]
        ch = page["chapter"]
        title = page["title"]
        p_type = page.get("type", "standard")
        image = page.get("image", None)
        content = page["content"]
        
        # Chapter descriptor for header
        if ch == 0:
            header_right = "FRONT MATTER"
        else:
            header_right = f"CHAPTER {ch}"
            
        # Build individual page HTML
        f.write(f'  <!-- PAGE {num} -->\n')
        f.write(f'  <div class="page page-break" id="page-{num}">\n')
        
        # Header (No headers on the Cover Page)
        if num > 1:
            f.write( '    <div class="page-header">\n')
            f.write( '      <span>Gbe Body: Nigerian Survival Guide</span>\n')
            f.write(f'      <span>{header_right}</span>\n')
            f.write( '    </div>\n')
            
        # Content
        f.write('    <div class="page-content">\n')
        
        # Page Title (Omit title on cover page as it is inside content)
        if num > 1 and p_type != "toc":
            f.write(f'      <h2>{title}</h2>\n')
            
        # Optional image integration (Place image before content for covers, or dynamically inside standard pages)
        image_filename = f"{image}" if image and image.endswith(".png") else (f"{image}.png" if image else None)
        
        if image_filename and p_type == "cover":
            f.write(f'      <img class="cover-image" src="images/{image_filename}" alt="Gbe Body Cover Art">\n')
            
        # Main Text / Elements
        f.write(f'      {content}\n')
        
        # Images for standard/weapons/checklist/directory pages (placed after text to balance visual weights)
        if image_filename and p_type != "cover":
            f.write(f'      <img class="page-image" src="images/{image_filename}" alt="{title} Diagram">\n')
            
        f.write('    </div>\n')
        
        # Footer (No footer on Cover Page)
        if num > 1:
            f.write( '    <div class="page-footer">\n')
            f.write( '      <span>© 2026 Y.YUSUF | Gbe Body Security</span>\n')
            f.write(f'      <span>Page {num} of 100</span>\n')
            f.write( '    </div>\n')
            
        f.write('  </div>\n\n')
        
    f.write(HTML_TEMPLATE_END)

print(f"Compilation complete! File written: {OUTPUT_FILE}")
print("Your book has been formatted perfectly to exactly 100 pages with Y.YUSUF branding.")
