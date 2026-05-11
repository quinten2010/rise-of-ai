import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const filename = searchParams.get("file");

  if (!filename) {
    return new NextResponse("Missing file parameter", { status: 400 });
  }

  const filePath = path.join(process.cwd(), filename);

  if (!fs.existsSync(filePath)) {
    return new NextResponse("File not found", { status: 404 });
  }

  const content = fs.readFileSync(filePath, "utf-8");
  const ext = path.extname(filename).toLowerCase();
  
  let contentType = "text/plain";
  if (ext === ".tsx" || ext === ".ts") contentType = "text/x-typescript";
  else if (ext === ".css") contentType = "text/css";
  else if (ext === ".json") contentType = "application/json";
  else if (ext === ".js") contentType = "application/javascript";

  return new NextResponse(content, {
    headers: {
      "Content-Type": `${contentType}; charset=utf-8`,
      "Content-Disposition": `attachment; filename="${filename.split("/").pop()}"`,
    },
  });
}