import Navigation from "./navigation";
import Motion from "./motion";
import "./phase2.css";
import "./phase6.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="p2">
      <a className="p3skip" href="#p3main">Skip to content</a>
      <Navigation />
      <main id="p3main" tabIndex={-1}>
        <Motion />
        {children}
      </main>
    </div>
  );
}
