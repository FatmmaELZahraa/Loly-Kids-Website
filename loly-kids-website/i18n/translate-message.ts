import englishMessages from '../messages/en.json';

type Namespace = keyof typeof englishMessages;
type Translator = (key: never) => string;

/** Translate dynamic English labels and validation messages using their catalog value. */
export function translateMessage(
  message: string | undefined,
  namespace: Namespace,
  translate: Translator,
): string {
  if (!message) return message ?? '';

  const entries = englishMessages[namespace] as Record<string, string>;
  const key = Object.keys(entries).find(
    (candidate) => candidate === message || entries[candidate] === message,
  );

  return key ? translate(key as never) : message;
}
