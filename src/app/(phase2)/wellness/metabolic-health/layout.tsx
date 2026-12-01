import { publicPageMetadata, siteImages } from "../../shared";

export const metadata = publicPageMetadata(
  "Metabolic health",
  "Learn about metabolic health and everyday habits.",
  siteImages.stoneStillLife,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
