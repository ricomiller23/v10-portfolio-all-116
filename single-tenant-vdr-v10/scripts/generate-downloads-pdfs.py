import os
import re
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

DOCS = [
    ("README.md", "/Users/ericmiller/Downloads/VDR_SINGLE_TENANT_README.pdf", "VDR SYSTEM & SPECIFICATION OVERVIEW"),
    ("DEPLOY.md", "/Users/ericmiller/Downloads/VDR_SINGLE_TENANT_DEPLOY_GUIDE.pdf", "SINGLE-TENANT PROVISIONING & DEPLOYMENT MANUAL"),
    ("SECURITY.md", "/Users/ericmiller/Downloads/VDR_SINGLE_TENANT_SECURITY_ARCHITECTURE.pdf", "VDR SECURITY ARCHITECTURE & THREAT MODEL"),
    ("RISKS.md", "/Users/ericmiller/Downloads/VDR_SINGLE_TENANT_RISK_REGISTER.pdf", "TOP 10 VDR ARCHITECTURAL RISKS & MITIGATIONS")
]

def make_pdf(src_md, dest_pdf, doc_title):
    if not os.path.exists(src_md):
        print(f"File not found: {src_md}")
        return

    with open(src_md, 'r', encoding='utf-8') as f:
        text = f.read()

    doc = SimpleDocTemplate(
        dest_pdf,
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=6
    )

    h2_style = ParagraphStyle(
        'H2',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=16,
        textColor=colors.HexColor('#1e3a8a'),
        spaceBefore=12,
        spaceAfter=6
    )

    h3_style = ParagraphStyle(
        'H3',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#0369a1'),
        spaceBefore=8,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=6
    )

    code_style = ParagraphStyle(
        'Code',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#0f172a'),
        backColor=colors.HexColor('#f1f5f9'),
        borderPadding=6,
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor('#1e293b'),
        leftIndent=15,
        spaceAfter=3
    )

    story = []

    # Institutional Header Bar
    header_data = [[
        Paragraph(f"<b>DATASITE VDR REFERENCE ARCHITECTURE</b><br/><font color='#64748b' size='8'>CONFIDENTIAL M&A TRANSACTION AUDIT • PROJECT CLIFF</font>", body_style),
        Paragraph(f"<font color='#0284c7' size='8'><b>SINGLE-TENANT SUITE</b><br/>{doc_title}</font>", ParagraphStyle('R', parent=body_style, alignment=2))
    ]]
    header_table = Table(header_data, colWidths=[320, 212])
    header_table.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 1.5, colors.HexColor('#0f172a')),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 14))

    lines = text.split('\n')
    in_code_block = False
    code_buffer = []

    for line in lines:
        if line.startswith('```'):
            if in_code_block:
                code_text = '<br/>'.join([c.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') for c in code_buffer])
                story.append(Paragraph(code_text, code_style))
                code_buffer = []
                in_code_block = False
            else:
                in_code_block = True
            continue

        if in_code_block:
            code_buffer.append(line)
            continue

        stripped = line.strip()
        if not stripped:
            continue

        if stripped.startswith('# '):
            story.append(Paragraph(stripped[2:], title_style))
            story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#cbd5e1'), spaceBefore=2, spaceAfter=8))
        elif stripped.startswith('## '):
            story.append(Paragraph(stripped[3:], h2_style))
        elif stripped.startswith('### '):
            story.append(Paragraph(stripped[4:], h3_style))
        elif stripped.startswith('- ') or stripped.startswith('* '):
            bullet_clean = stripped[2:].replace('**', '<b>', 1)
            bullet_clean = bullet_clean.replace('**', '</b>', 1)
            story.append(Paragraph(f"&bull; {bullet_clean}", bullet_style))
        elif stripped.startswith('---'):
            story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#e2e8f0'), spaceBefore=6, spaceAfter=8))
        else:
            text_clean = stripped.replace('**', '<b>', 1)
            text_clean = text_clean.replace('**', '</b>', 1)
            story.append(Paragraph(text_clean, body_style))

    doc.build(story)
    print(f"Generated PDF: {dest_pdf} ({os.path.getsize(dest_pdf)} bytes)")

for src, dest, title in DOCS:
    make_pdf(src, dest, title)
