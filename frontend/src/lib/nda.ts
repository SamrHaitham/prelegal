export type Party = {
  name: string;
  title: string;
  company: string;
  noticeAddress: string;
};

export type NdaData = {
  purpose: string;
  effectiveDate: string; // yyyy-mm-dd from <input type="date">
  mndaTermType: "expires" | "continues";
  mndaTermYears: string; // raw input so the field can be cleared while typing
  confidentialityType: "years" | "perpetual";
  confidentialityYears: string;
  governingLaw: string;
  jurisdiction: string;
  modifications: string;
  party1: Party;
  party2: Party;
};

const emptyParty: Party = { name: "", title: "", company: "", noticeAddress: "" };

export const defaultNdaData: NdaData = {
  purpose: "Evaluating whether to enter into a business relationship with the other party.",
  effectiveDate: "",
  mndaTermType: "expires",
  mndaTermYears: "1",
  confidentialityType: "years",
  confidentialityYears: "1",
  governingLaw: "",
  jurisdiction: "",
  modifications: "",
  party1: emptyParty,
  party2: emptyParty,
};

/** Returns the value, or a bracketed placeholder when it is blank. */
export function orPlaceholder(value: string, placeholder: string): string {
  return value.trim() || `[${placeholder}]`;
}

/** "1 year", "3 years", or a placeholder when the input is not a positive whole number. */
function years(input: string): string {
  const n = Number(input);
  if (!Number.isInteger(n) || n < 1) return "[number of years]";
  return `${n} year${n === 1 ? "" : "s"}`;
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return "[Effective Date]";
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function describeMndaTerm(data: NdaData): string {
  return data.mndaTermType === "expires"
    ? `Expires ${years(data.mndaTermYears)} from Effective Date.`
    : "Continues until terminated in accordance with the terms of the MNDA.";
}

export function describeConfidentialityTerm(data: NdaData): string {
  return data.confidentialityType === "years"
    ? `${years(data.confidentialityYears)} from Effective Date, but in the case of trade secrets until Confidential Information is no longer considered a trade secret under applicable laws.`
    : "In perpetuity.";
}

/** Cover Page rows shared by the HTML preview and the PDF. */
export function coverPageTerms(data: NdaData): { label: string; hint: string; value: string }[] {
  return [
    { label: "Purpose", hint: "How Confidential Information may be used", value: orPlaceholder(data.purpose, "Purpose") },
    { label: "Effective Date", hint: "", value: formatDate(data.effectiveDate) },
    { label: "MNDA Term", hint: "The length of this MNDA", value: describeMndaTerm(data) },
    {
      label: "Term of Confidentiality",
      hint: "How long Confidential Information is protected",
      value: describeConfidentialityTerm(data),
    },
    { label: "Governing Law", hint: "", value: orPlaceholder(data.governingLaw, "Governing Law") },
    { label: "Jurisdiction", hint: "", value: orPlaceholder(data.jurisdiction, "Jurisdiction") },
    { label: "MNDA Modifications", hint: "", value: data.modifications.trim() || "None." },
  ];
}

export const signatureRows: { label: string; key: keyof Party | null }[] = [
  { label: "Signature", key: null },
  { label: "Print Name", key: "name" },
  { label: "Title", key: "title" },
  { label: "Company", key: "company" },
  { label: "Notice Address", key: "noticeAddress" },
  { label: "Date", key: null },
];

export function pdfFileName(data: NdaData): string {
  const slug = [data.party1.company, data.party2.company]
    .map((c) => c.trim().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""))
    .filter(Boolean)
    .join("-");
  return slug ? `Mutual-NDA-${slug}.pdf` : "Mutual-NDA.pdf";
}
