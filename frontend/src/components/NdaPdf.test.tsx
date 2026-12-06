// @vitest-environment node
import { describe, expect, it } from "vitest";
import { renderToBuffer } from "@react-pdf/renderer";
import { defaultNdaData } from "@/lib/nda";
import { NdaPdf } from "./NdaPdf";

describe("NdaPdf", () => {
  it("renders a valid PDF document", async () => {
    const data = {
      ...defaultNdaData,
      effectiveDate: "2026-12-06",
      governingLaw: "Delaware",
      jurisdiction: "New Castle, DE",
      party1: { name: "Jane Doe", title: "CEO", company: "Acme Inc.", noticeAddress: "jane@acme.test" },
    };
    const buffer = await renderToBuffer(<NdaPdf data={data} />);
    expect(buffer.subarray(0, 5).toString()).toBe("%PDF-");
    expect(buffer.length).toBeGreaterThan(5000);
  }, 30000);
});
