import { publicPageMetadata, siteImages } from "../shared";

export const metadata = publicPageMetadata(
  "About",
  "Learn why ALTURE makes prescription weight loss information easier to understand and what movement and freedom mean to us.",
  siteImages.coastalTrail,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
