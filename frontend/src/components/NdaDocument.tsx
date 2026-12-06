import { coverPageTerms, signatureRows, type NdaData } from "@/lib/nda";
import { parseMarkup } from "@/lib/markup";
import { ATTRIBUTION, STANDARD_TERMS_URL, STANDARD_TERMS_VERSION, standardTerms } from "@/lib/standardTerms";

/** On-screen rendering of the completed Mutual NDA: Cover Page followed by the Standard Terms. */
export function NdaDocument({ data }: { data: NdaData }) {
  return (
    <article className="space-y-8 font-serif text-[15px] leading-relaxed text-slate-900">
      <section aria-label="Cover Page" className="space-y-5">
        <h2 className="text-center text-2xl font-bold">Mutual Non-Disclosure Agreement</h2>
        <p>
          This Mutual Non-Disclosure Agreement (the &ldquo;MNDA&rdquo;) consists of: (1) this Cover Page
          (&ldquo;<strong>Cover Page</strong>&rdquo;) and (2) the Common Paper Mutual NDA Standard Terms Version{" "}
          {STANDARD_TERMS_VERSION} (&ldquo;<strong>Standard Terms</strong>&rdquo;) identical to those posted at{" "}
          <a className="underline" href={STANDARD_TERMS_URL} target="_blank" rel="noreferrer">
            commonpaper.com/standards/mutual-nda/{STANDARD_TERMS_VERSION}
          </a>
          . Any modifications of the Standard Terms should be made on the Cover
          Page, which will control over conflicts with the Standard Terms.
        </p>

        <dl className="space-y-3">
          {coverPageTerms(data).map((term) => (
            <div key={term.label}>
              <dt className="font-bold">
                {term.label}
                {term.hint && <span className="ml-2 font-normal italic text-slate-500">{term.hint}</span>}
              </dt>
              <dd className="whitespace-pre-wrap">{term.value}</dd>
            </div>
          ))}
        </dl>

        <p>By signing this Cover Page, each party agrees to enter into this MNDA as of the Effective Date.</p>

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-1/4 border border-slate-300 p-2" />
              <th className="border border-slate-300 p-2">PARTY 1</th>
              <th className="border border-slate-300 p-2">PARTY 2</th>
            </tr>
          </thead>
          <tbody>
            {signatureRows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="border border-slate-300 p-2 text-left font-semibold">
                  {row.label}
                </th>
                {([data.party1, data.party2] as const).map((party, i) => (
                  <td key={i} className="h-10 border border-slate-300 p-2">
                    {row.key ? party[row.key] : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-label="Standard Terms" className="space-y-4 border-t border-slate-200 pt-8">
        <h2 className="text-center text-xl font-bold">Standard Terms</h2>
        <ol className="space-y-3">
          {standardTerms.map((section, i) => (
            <li key={section.title}>
              {i + 1}. <strong>{section.title}</strong>.{" "}
              {parseMarkup(section.text).map((seg, j) =>
                seg.kind === "text" ? (
                  seg.value
                ) : seg.kind === "defined" ? (
                  <strong key={j}>{seg.value}</strong>
                ) : (
                  <span key={j} className="underline decoration-dotted">
                    {seg.value}
                  </span>
                ),
              )}
            </li>
          ))}
        </ol>
        <p className="text-xs text-slate-500">{ATTRIBUTION}</p>
      </section>
    </article>
  );
}
