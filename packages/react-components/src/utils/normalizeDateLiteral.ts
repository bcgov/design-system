/*
  Node 24 and earlier format the space before "AM"/"PM" as a narrow no-break
  space (U+202F), while browsers and Node 26 use a regular space. Using a
  regular space everywhere keeps server-rendered markup in sync with the client.
*/
export default function normalizeDateLiteral(text: string): string {
  return text.replace(/\u202f/g, " ");
}
