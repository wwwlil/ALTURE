import { publicPageMetadata, siteImages } from "../../shared";

export const metadata = publicPageMetadata(
  "Longevity & wellness",
  "Explore healthy aging and wellness education.",
  siteImages.careDesk,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
