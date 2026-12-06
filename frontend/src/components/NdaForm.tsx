"use client";

import type { NdaData, Party } from "@/lib/nda";

type Props = {
  data: NdaData;
  onChange: (data: NdaData) => void;
};

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export function NdaForm({ data, onChange }: Props) {
  const set = <K extends keyof NdaData>(key: K, value: NdaData[K]) => onChange({ ...data, [key]: value });

  const setParty = (which: "party1" | "party2", key: keyof Party, value: string) =>
    onChange({ ...data, [which]: { ...data[which], [key]: value } });

  return (
    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
      <fieldset className="space-y-4">
        <legend className="mb-2 text-base font-semibold text-slate-900">Agreement terms</legend>

        <Field label="Purpose">
          <textarea
            className={inputClass}
            rows={3}
            value={data.purpose}
            onChange={(e) => set("purpose", e.target.value)}
          />
        </Field>

        <Field label="Effective Date">
          <input
            type="date"
            className={inputClass}
            value={data.effectiveDate}
            onChange={(e) => set("effectiveDate", e.target.value)}
          />
        </Field>

        <Field label="MNDA Term">
          <div className="flex gap-2">
            <select
              className={inputClass}
              value={data.mndaTermType}
              onChange={(e) => set("mndaTermType", e.target.value as NdaData["mndaTermType"])}
            >
              <option value="expires">Expires after (years)</option>
              <option value="continues">Until terminated</option>
            </select>
            {data.mndaTermType === "expires" && (
              <input
                type="number"
                min={1}
                step={1}
                aria-label="MNDA Term in years"
                className={`${inputClass} w-24`}
                value={data.mndaTermYears}
                onChange={(e) => set("mndaTermYears", e.target.value)}
              />
            )}
          </div>
        </Field>

        <Field label="Term of Confidentiality">
          <div className="flex gap-2">
            <select
              className={inputClass}
              value={data.confidentialityType}
              onChange={(e) => set("confidentialityType", e.target.value as NdaData["confidentialityType"])}
            >
              <option value="years">Years (trade secrets longer)</option>
              <option value="perpetual">In perpetuity</option>
            </select>
            {data.confidentialityType === "years" && (
              <input
                type="number"
                min={1}
                step={1}
                aria-label="Term of Confidentiality in years"
                className={`${inputClass} w-24`}
                value={data.confidentialityYears}
                onChange={(e) => set("confidentialityYears", e.target.value)}
              />
            )}
          </div>
        </Field>

        <Field label="Governing Law (state)">
          <input
            className={inputClass}
            placeholder="Delaware"
            value={data.governingLaw}
            onChange={(e) => set("governingLaw", e.target.value)}
          />
        </Field>

        <Field label="Jurisdiction (city or county and state)">
          <input
            className={inputClass}
            placeholder="New Castle, DE"
            value={data.jurisdiction}
            onChange={(e) => set("jurisdiction", e.target.value)}
          />
        </Field>

        <Field label="MNDA Modifications (optional)">
          <textarea
            className={inputClass}
            rows={2}
            value={data.modifications}
            onChange={(e) => set("modifications", e.target.value)}
          />
        </Field>
      </fieldset>

      {(["party1", "party2"] as const).map((which, i) => (
        <fieldset key={which} className="space-y-4">
          <legend className="mb-2 text-base font-semibold text-slate-900">Party {i + 1}</legend>
          <Field label="Company">
            <input
              className={inputClass}
              value={data[which].company}
              onChange={(e) => setParty(which, "company", e.target.value)}
            />
          </Field>
          <Field label="Signatory name">
            <input
              className={inputClass}
              value={data[which].name}
              onChange={(e) => setParty(which, "name", e.target.value)}
            />
          </Field>
          <Field label="Signatory title">
            <input
              className={inputClass}
              value={data[which].title}
              onChange={(e) => setParty(which, "title", e.target.value)}
            />
          </Field>
          <Field label="Notice address (email or postal)">
            <input
              className={inputClass}
              value={data[which].noticeAddress}
              onChange={(e) => setParty(which, "noticeAddress", e.target.value)}
            />
          </Field>
        </fieldset>
      ))}
    </form>
  );
}
