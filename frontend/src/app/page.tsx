import { NdaCreator } from "@/components/NdaCreator";

export default function Home() {
  return (
    <main className="flex-1 bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <h1 className="text-xl font-bold text-slate-900">Mutual NDA Creator</h1>
          <p className="text-sm text-slate-500">
            Fill in the key terms to generate a Common Paper Mutual NDA, then download it as a PDF.
          </p>
        </div>
      </header>
      <NdaCreator />
    </main>
  );
}
