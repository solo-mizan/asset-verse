import { RequestsWorkspace } from "@/components/requests-workspace";
import { requestsQueue } from "@/lib/assetverse-data";

export default function RequestsPage() {
  return <RequestsWorkspace requests={requestsQueue} />;
}
