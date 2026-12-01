import { publicPageMetadata } from "../shared";

export const metadata = publicPageMetadata(
  "Prescription Weight Loss FAQ",
  "Find answers about semaglutide, tirzepatide, clinician evaluation, enrollment, lab work, and medication safety.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
