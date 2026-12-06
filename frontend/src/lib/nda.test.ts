import { describe, expect, it } from "vitest";
import {
  coverPageTerms,
  defaultNdaData,
  describeConfidentialityTerm,
  describeMndaTerm,
  formatDate,
  pdfFileName,
} from "./nda";
import { parseMarkup } from "./markup";
import { standardTerms } from "./standardTerms";

describe("nda helpers", () => {
  it("formats the effective date and shows a placeholder when empty", () => {
    expect(formatDate("2026-12-06")).toBe("December 6, 2026");
    expect(formatDate("")).toBe("[Effective Date]");
  });

  it("describes the MNDA term", () => {
    expect(describeMndaTerm({ ...defaultNdaData, mndaTermYears: "1" })).toBe("Expires 1 year from Effective Date.");
    expect(describeMndaTerm({ ...defaultNdaData, mndaTermYears: "3" })).toBe("Expires 3 years from Effective Date.");
    expect(describeMndaTerm({ ...defaultNdaData, mndaTermYears: "" })).toBe(
      "Expires [number of years] from Effective Date.",
    );
    expect(describeMndaTerm({ ...defaultNdaData, mndaTermType: "continues" })).toMatch(/^Continues until terminated/);
  });

  it("describes the term of confidentiality", () => {
    expect(describeConfidentialityTerm({ ...defaultNdaData, confidentialityYears: "2" })).toMatch(
      /^2 years from Effective Date, but in the case of trade secrets/,
    );
    expect(describeConfidentialityTerm({ ...defaultNdaData, confidentialityType: "perpetual" })).toBe("In perpetuity.");
  });

  it("uses placeholders for blank cover page values", () => {
    const values = Object.fromEntries(coverPageTerms(defaultNdaData).map((t) => [t.label, t.value]));
    expect(values["Governing Law"]).toBe("[Governing Law]");
    expect(values["Jurisdiction"]).toBe("[Jurisdiction]");
    expect(values["MNDA Modifications"]).toBe("None.");
  });

  it("builds a PDF file name from the party companies", () => {
    expect(pdfFileName(defaultNdaData)).toBe("Mutual-NDA.pdf");
    const data = {
      ...defaultNdaData,
      party1: { ...defaultNdaData.party1, company: "Acme, Inc." },
      party2: { ...defaultNdaData.party2, company: "Globex" },
    };
    expect(pdfFileName(data)).toBe("Mutual-NDA-Acme-Inc-Globex.pdf");
  });
});

describe("standard terms", () => {
  it("contains all 11 sections of the Common Paper Mutual NDA", () => {
    expect(standardTerms).toHaveLength(11);
    expect(standardTerms[0].title).toBe("Introduction");
    expect(standardTerms[10].title).toBe("General");
  });

  it("parses defined terms and cover page references", () => {
    expect(parseMarkup("the **MNDA** for the [[Purpose]].")).toEqual([
      { kind: "text", value: "the " },
      { kind: "defined", value: "MNDA" },
      { kind: "text", value: " for the " },
      { kind: "coverTerm", value: "Purpose" },
      { kind: "text", value: "." },
    ]);
  });
});
