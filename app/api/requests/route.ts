import { NextResponse } from "next/server";
import { requestsQueue } from "@/lib/assetverse-data";

export async function GET() {
  return NextResponse.json({
    total: requestsQueue.length,
    items: requestsQueue,
  });
}
