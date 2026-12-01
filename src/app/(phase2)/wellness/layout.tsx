import { publicPageMetadata, siteImages } from "../shared";

export const metadata = publicPageMetadata(
  "Explore wellness",
  "Explore movement, healthy aging and metabolic health education.",
  siteImages.trailGear,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
