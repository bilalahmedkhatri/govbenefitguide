export const CONTACT_EMAIL = "merceralexrusskie@gmail.com";

export function contactHref(subject?: string) {
  const href = "mailto:" + CONTACT_EMAIL;
  return subject ? href + "?subject=" + encodeURIComponent(subject) : href;
}
