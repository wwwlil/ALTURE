import { Faq, Hero, Journey, Providers, Transparency, TreatmentCards } from './weight-management/sections';
import { Shell } from './weight-management/shell';

export default function Home() {
  return (
    <Shell>
      <Hero />
      <TreatmentCards />
      <Journey />
      <Providers />
      <Transparency />
      <Faq />
    </Shell>
  );
}
