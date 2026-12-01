"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const questions = [
  {
    prompt: "What would you like to discuss?",
    choices: ["Understanding my options", "Comparing treatment formats", "Asking about follow-up"],
  },
  {
    prompt: "Have you used prescription weight-management medication before?",
    choices: ["Yes", "No", "Unsure"],
  },
  {
    prompt: "What would you like the clinician to review with you?",
    choices: ["Current medications", "Health history", "Both"],
  },
  {
    prompt: "What question would you bring to a first visit?",
    choices: ["How does follow-up work?", "What should I know about side effects?", "How do I compare treatment formats?"],
  },
] as const;

export default function AssessmentPreview({ productName }: { productName: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [sampleQuestion, setSampleQuestion] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const question = questions[step];
  const isLastQuestion = step === questions.length - 1;
  const canContinue = Boolean(answers[step] || (isLastQuestion && sampleQuestion.trim()));

  useEffect(() => {
    if (dialog.current?.open) {
      dialog.current.scrollTop = 0;
      stepHeading.current?.focus({ preventScroll: true });
    }
  }, [step]);

  function restart() {
    setStep(0);
    setAnswers([]);
    setSampleQuestion("");
    dialog.current?.scrollTo(0, 0);
    stepHeading.current?.focus({ preventScroll: true });
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        ref={trigger}
        className="p2button product-assessment-trigger"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          stepHeading.current?.focus();
        }}
      >
        Preview the assessment
      </button>
      <dialog
        ref={dialog}
        className="product-assessment"
        aria-labelledby="assessment-title"
        aria-describedby="assessment-description"
        onClose={() => {
          restart();
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="assessment-header">
          <div>
            <h2 id="assessment-title">Sample assessment</h2>
            <p className="assessment-product">{productName}</p>
          </div>
          <button type="button" className="assessment-close" onClick={close} aria-label="Close sample assessment">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <p id="assessment-description">Use sample answers to see how intake works.</p>

        {question ? (
          <>
            <p className="assessment-progress">Step {step + 1} of {questions.length}</p>
            <fieldset className="assessment-choices" key={step} aria-labelledby="assessment-step">
              <h3 ref={stepHeading} id="assessment-step" tabIndex={-1}>{question.prompt}</h3>
              {question.choices.map((choice) => (
                <label className="assessment-choice" key={choice}>
                  <input
                    type="radio"
                    name={`assessment-sample-${step}`}
                    checked={answers[step] === choice}
                    onChange={() => setAnswers((previous) => {
                      const next = [...previous];
                      next[step] = choice;
                      return next;
                    })}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </fieldset>
            {isLastQuestion && (
              <label className="assessment-custom">
                Try a sample question <span>(optional)</span>
                <input
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={120}
                  placeholder="How does follow-up work?"
                  value={sampleQuestion}
                  onChange={(event) => setSampleQuestion(event.target.value)}
                />
              </label>
            )}
            <div className="assessment-actions">
              <button type="button" className="assessment-secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
              <button type="button" className="assessment-secondary" onClick={restart}>Restart</button>
              <button type="button" className="p2button assessment-next" disabled={!canContinue} onClick={() => setStep(step + 1)}>Next</button>
            </div>
          </>
        ) : (
          <>
            <h3 className="assessment-complete" ref={stepHeading} tabIndex={-1}>Preview complete. No information was submitted.</h3>
            <dl className="assessment-recap">
              {questions.map(({ prompt }, index) => (
                <div key={prompt}>
                  <dt>{prompt}</dt>
                  {answers[index] && <dd>{answers[index]}</dd>}
                  {index === questions.length - 1 && sampleQuestion.trim() && <dd>{sampleQuestion.trim()}</dd>}
                </div>
              ))}
            </dl>
            <div className="assessment-actions">
              <button type="button" className="assessment-secondary" onClick={() => setStep(step - 1)}>Back</button>
              <button type="button" className="assessment-secondary" onClick={restart}>Restart</button>
              <button type="button" className="p2button assessment-next" onClick={close}>Return to product</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
