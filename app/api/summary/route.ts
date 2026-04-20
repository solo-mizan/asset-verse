import { NextResponse } from "next/server";
import {
  anomalyAlerts,
  assetPortfolio,
  dashboardMetrics,
  requestsQueue,
  systemHealth,
} from "@/lib/assetverse-data";

export async function GET() {
  return NextResponse.json({
    metrics: dashboardMetrics,
    trackedAssets: assetPortfolio.length,
    openRequests: requestsQueue.length,
    alerts: anomalyAlerts,
    systemHealth,
  });
}
