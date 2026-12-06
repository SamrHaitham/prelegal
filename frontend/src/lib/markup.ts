export type Segment = { kind: "text" | "defined" | "coverTerm"; value: string };

/** Splits Standard Terms text into plain text, **defined terms** and [[Cover Page terms]]. */
export function parseMarkup(text: string): Segment[] {
  return text
    .split(/(\*\*.+?\*\*|\[\[.+?\]\])/)
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith("**")) return { kind: "defined", value: part.slice(2, -2) };
      if (part.startsWith("[[")) return { kind: "coverTerm", value: part.slice(2, -2) };
      return { kind: "text", value: part };
    });
}
