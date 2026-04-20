import { AssetsWorkspace } from "@/components/assets-workspace";
import { assetPortfolio } from "@/lib/assetverse-data";

export default function AssetsPage() {
  return <AssetsWorkspace assets={assetPortfolio} />;
}
