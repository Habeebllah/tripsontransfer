import { TFunction } from "i18next";

/**
 * Safely parses stringified JSON from i18next and returns a typed object.
 * @param t - The i18next TFunction
 * @param rootKey - The main key in i18nexus (e.g., 'landing_page')
 * @param path - The internal path (e.g., 'hero.s')
 */
export function getI18nData<T>(
  t: TFunction,
  rootKey: string,
  path: string,
): T | null {
  // 1. Request the actual object from i18next
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = t(rootKey, { returnObjects: true }) as Record<string, any>;

  // 2. Check if i18next returned the key name (string) instead of the object
  if (typeof data === "string") {
    console.warn(
      `i18n key "${rootKey}" returned a string instead of an object.`,
    );
    return null;
  }

  try {
    // 3. Navigate the path (e.g., "hero.s") through the object
    const result = path.split(".").reduce((acc, part) => {
      return acc && typeof acc === "object" ? acc[part] : null;
    }, data);

    return result as T;
  } catch (error) {
    console.error(
      `Error navigating i18n path "${path}" in "${rootKey}":`,
      error,
    );
    return null;
  }
}
