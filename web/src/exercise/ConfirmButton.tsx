import { useState } from 'react';
import { tr } from '../i18n';

/** A button that asks once more before it does something that cannot be undone. */
export default function ConfirmButton({
  label,
  question,
  disabled = false,
  onConfirm,
}: {
  label: string;
  question: string;
  disabled?: boolean;
  onConfirm: () => void;
}) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button
        className="secondary-button danger"
        type="button"
        disabled={disabled}
        onClick={() => setAsking(true)}
      >
        {label}
      </button>
    );
  }
  return (
    <div className="confirm-box" role="group" aria-label={label}>
      <p role="alert">{question}</p>
      <button
        className="secondary-button danger"
        type="button"
        onClick={() => {
          setAsking(false);
          onConfirm();
        }}
      >
        {tr('نعم، متأكد', 'Yes, I am sure')}
      </button>
      <button
        className="secondary-button"
        type="button"
        onClick={() => setAsking(false)}
      >
        {tr('إلغاء', 'Cancel')}
      </button>
    </div>
  );
}
