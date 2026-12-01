'use client';

import { useState } from 'react';
import { treatments, type TreatmentSlug } from './content';

const outcomes = {
  submitted: 'Awaiting simulated clinician review',
  approved: 'Simulated approval · Awaiting payment',
  declined: 'Simulated decline · No charge',
};

export function OrderPreview() {
  const [treatment, setTreatment] = useState<TreatmentSlug>('semaglutide');
  const [status, setStatus] = useState<keyof typeof outcomes | 'intake'>('intake');

  return (
    <div className="wm-card wm-order">
      {status === 'intake' ? (
        <form onSubmit={event => {
          event.preventDefault();
          setStatus('submitted');
        }}>
          <h2>Sample intake</h2>
          <label htmlFor="sample-treatment">Choose a treatment to preview</label>
          <select id="sample-treatment" value={treatment} onChange={event => setTreatment(event.target.value as TreatmentSlug)}>
            {Object.entries(treatments).map(([slug, item]) => (
              <option key={slug} value={slug}>{item.name} ({item.form})</option>
            ))}
          </select>
          <p>A real clinician would review your intake and determine which medication, if any, is appropriate.</p>
          <button className="wm-button" type="submit">Submit sample intake</button>
        </form>
      ) : (
        <>
          <div role="status">
            <h2>{outcomes[status]}</h2>
            <p>Sample treatment request: {treatments[treatment].name} ({treatments[treatment].form})</p>
            {status === 'approved' && <p>In the live flow, ALTURE would show the clinician-selected medication and final price before asking you to authorize payment. Payment is unavailable in this preview.</p>}
            {status === 'declined' && <p>The sample order ends here. No payment is requested.</p>}
          </div>
          <div className="wm-actions">
            {status === 'submitted' && (
              <>
                <button className="wm-button" type="button" onClick={() => setStatus('approved')}>Simulate approval</button>
                <button className="wm-button wm-secondary" type="button" onClick={() => setStatus('declined')}>Simulate decline</button>
              </>
            )}
            <button className="wm-button wm-secondary" type="button" onClick={() => {
              setTreatment('semaglutide');
              setStatus('intake');
            }}>Restart preview</button>
          </div>
        </>
      )}
    </div>
  );
}
