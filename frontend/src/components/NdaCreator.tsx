"use client";

import { useState } from "react";
import { defaultNdaData } from "@/lib/nda";
import { NdaForm } from "./NdaForm";
import { NdaDocument } from "./NdaDocument";
import { DownloadPdfButton } from "./DownloadPdfButton";

export function NdaCreator() {
  const [data, setData] = useState(defaultNdaData);

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[minmax(320px,2fr)_3fr]">
      <section aria-label="NDA details" className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pr-2">
        <NdaForm data={data} onChange={setData} />
      </section>

      <section aria-label="NDA preview" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Preview</h2>
          <DownloadPdfButton data={data} />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <NdaDocument data={data} />
        </div>
      </section>
    </div>
  );
}
