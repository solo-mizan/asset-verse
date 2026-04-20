import { AssetVerseShell } from "@/components/assetverse-shell";

export default function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AssetVerseShell>{children}</AssetVerseShell>;
}
