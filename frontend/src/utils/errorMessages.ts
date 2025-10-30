import fr from "../errors_messages/errors_fr.json"

export function getErrorMessage(errorCode?: string) {
  if (!errorCode) return fr.unexpected_error;
  return fr[errorCode as keyof typeof fr] || fr.unexpected_error;
}
