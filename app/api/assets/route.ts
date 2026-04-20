import { NextResponse } from "next/server";
import { assetPortfolio } from "@/lib/assetverse-data";

export async function GET() {
  return NextResponse.json({
    total: assetPortfolio.length,
    items: assetPortfolio,
  });
}
