import { Faq, Hero, Journey, Transparency, TreatmentCards } from './weight-management/sections';
import { Shell } from './weight-management/shell';

export default function Home() {
  return (
    <Shell>
      <Hero />
      <TreatmentCards />
      <Journey />
      <Transparency />
      <Faq />
    </Shell>
  );
}
