import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { toError } from './errors';

export function setFormErrors<T extends FieldValues>(
  error: unknown,
  values: T,
  setError: UseFormSetError<T>
) {
  const err = toError(error);
  if (err.isGlobal) return; // shown by the global toast
  console.log("err",err)

  const known = Object.entries(err.fields).filter(([name]) => name in values);
  known.forEach(([name, message]) => setError(name as Path<T>, { message }));

  if (!known.length) setError('root', { message: err.message });
}