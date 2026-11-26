import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";
import fs from "fs";
import path from "path";

export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  const code = rawCode.toUpperCase();
  const doc = dealroomStore.getDocumentByCode(code);

  if (!doc) {
    return new NextResponse("Document not found", { status: 404 });
  }

  const currentVer = doc.versions.find(v => v.isCurrent) || doc.versions[0];
  const url = new URL(req.url);
  const isDownload = url.searchParams.get("download") === "true";

  if (currentVer && currentVer.fileName) {
    const filePath = path.join(process.cwd(), "public", "docs", currentVer.fileName);
    if (fs.existsSync(filePath)) {
      const buffer = fs.readFileSync(filePath);
      const ext = path.extname(currentVer.fileName).toLowerCase();

      let contentType = currentVer.mime || "application/octet-stream";
      if (ext === ".pdf") contentType = "application/pdf";
      else if (ext === ".docx") contentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      else if (ext === ".xlsx") contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      else if (ext === ".pptx") contentType = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
      else if (ext === ".md") contentType = "text/markdown; charset=utf-8";

      const headers: Record<string, string> = {
        "Content-Type": contentType,
        "Content-Disposition": isDownload 
          ? `attachment; filename="${encodeURIComponent(currentVer.fileName)}"` 
          : `inline; filename="${encodeURIComponent(currentVer.fileName)}"`,
        "Content-Length": buffer.length.toString(),
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=3600"
      };

      return new NextResponse(buffer, {
        status: 200,
        headers
      });
    }
  }

  // Fallback markdown representation if file not on disk
  const content = `# ZIRO HEALTH CORP. — OFFICIAL DILIGENCE ARTIFACT
CODE: ${doc.code}
TITLE: ${doc.title}
TOPIC: ${doc.topic}
STATUS: ${doc.status.toUpperCase()}
VERSION: ${currentVer ? currentVer.version : 1}.0
SHA-256: ${currentVer ? currentVer.sha256 : "pending"}
GENERATED: ${new Date().toISOString()}

===================================================================
SUMMARY & SCOPE:
${doc.description}

GOVERNANCE NOTICE:
This document is confidential and subject to private offering exemption rules.
Tristar Wellness Solutions, Inc. (d/b/a ZIRO Health, OTC: TWSI).
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": isDownload 
        ? `attachment; filename="${doc.code}_${doc.title.replace(/[^a-zA-Z0-9]/g, "_")}.md"`
        : "inline",
      "X-Robots-Tag": "noindex, nofollow"
    }
  });
}
