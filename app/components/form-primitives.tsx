import { useEffect, useRef } from "react";

export function FormError({
  message,
  errors,
}: {
  message?: string;
  errors?: Record<string, string[] | undefined>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const messages = [
    message,
    ...Object.values(errors ?? {}).flatMap((items) => items ?? []),
  ].filter(Boolean) as string[];

  useEffect(() => {
    if (messages.length > 0) ref.current?.focus();
  }, [message, errors, messages.length]);

  if (messages.length === 0) return null;
  return (
    <div
      ref={ref}
      className="form-feedback form-error"
      role="alert"
      tabIndex={-1}
    >
      <strong>Please review the submission</strong>
      <ul>
        {messages.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function Honeypot() {
  return (
    <div className="hp-field" aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

export function SubmitButton({
  children,
  pending,
}: {
  children: React.ReactNode;
  pending: boolean;
}) {
  return (
    <button type="submit" className="form-submit" disabled={pending}>
      {pending ? "Sending…" : children}
    </button>
  );
}
