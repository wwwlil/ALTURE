import { publicPageMetadata, siteImages } from "../shared";

export const metadata = publicPageMetadata(
  "How Prescription Weight Loss Care Works",
  "Learn how to check enrollment, what a licensed clinician reviews, and who fills an appropriate prescription.",
  siteImages.careDesk,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
