import Link from "next/link";
import { careAccessHref } from "../shared";

export default function Page() {
  const items = [
    ["What is ALTURE?", "A wellness education brand focused on movement, healthy aging and informed healthcare decisions."],
    ["Do I need an account?", "You can read product information, the care guide and policies without an account."],
    ["Does an intake guarantee treatment?", "A licensed clinician decides whether a prescription is appropriate after evaluating you."],
    ["Can I purchase medication here?", "This informational site does not process medication purchases or prescriptions."],
  ];

  return (
    <section className="p2section">
      <p className="p2tag">Good to know</p>
      <h1>Questions, <em>answered.</em></h1>
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
      <details>
        <summary>Can I enroll in clinical care?</summary>
        <p><Link className="textlink" href={careAccessHref}>See current enrollment status</Link></p>
      </details>
    </section>
  );
}
