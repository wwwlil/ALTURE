import { publicPageMetadata, siteImages } from "../../shared";

export const metadata = publicPageMetadata(
  "Movement & mobility",
  "Learn about everyday movement and mobility.",
  siteImages.coastalTrail,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
