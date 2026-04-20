import { NextResponse } from "next/server";
import {
  allocationRecommendations,
  anomalyAlerts,
  departmentUtilization,
  forecastSeries,
} from "@/lib/assetverse-data";

export async function GET() {
  return NextResponse.json({
    forecastSeries,
    anomalyAlerts,
    departmentUtilization,
    allocationRecommendations,
  });
}
