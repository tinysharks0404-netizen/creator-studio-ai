import { useState } from 'react';

type FormErrors<T> = Partial<Record<keyof T, string>>;

export function useFormState<T extends Record<string, unknown>>(initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [submitted, setSubmitted] = useState<T | null>(null);

  function setValue<K extends keyof T>(key: K, value: T[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
    setSubmitted(null);
  }

  function submit(validate: (current: T) => FormErrors<T>): boolean {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const valid = Object.values(nextErrors).every((message) => !message);
    if (valid) {
      setSubmitted({ ...values });
    }
    return valid;
  }

  function clearSubmitted() {
    setSubmitted(null);
  }

  return { values, errors, submitted, setValue, submit, clearSubmitted };
}
