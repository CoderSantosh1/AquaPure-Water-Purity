"use client";
import { mapThemeUploadAssetsInData , useAquaPureReveal } from "../../../lib/aquaPureAssets";

const DEFAULT_CONTENT = {
  "eyebrow": "FAQS",
  "title": "Frequently Asked",
  "titleHighlight": "Questions",
  "items": [
    {
      "question": "Which water purifier is right for my home?",
      "answer": "It depends on your water source and TDS level. We test your water and recommend RO, UV, UF or a combination."
    },
    {
      "question": "How often should filters be replaced?",
      "answer": "Sediment and carbon filters usually need replacement every 6 to 12 months, and the RO membrane every 2 to 3 years, depending on usage and water quality."
    },
    {
      "question": "Do you provide installation?",
      "answer": "Yes. Our technicians install the purifier, check the output water and show you how to use it."
    },
    {
      "question": "Do you offer an annual maintenance contract?",
      "answer": "Yes. Our AMC plans cover scheduled servicing, filter changes and breakdown visits."
    },
    {
      "question": "Do you supply purifiers for offices and businesses?",
      "answer": "Yes. We supply and maintain commercial RO systems for offices, schools, clinics and restaurants."
    }
  ]
};

export default function AquaPureFAQ1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useAquaPureReveal<HTMLDivElement>(0, 28);
  return (
    <section id="faq" className="bg-[#f1fafc] px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em]" style={{ color: "var(--secondary-text)" }}>
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
            {String(data.eyebrow || "")}
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
            <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h2>
        </div>
        <div className="border-t border-slate-200">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7">
              <h3 className="text-base font-extrabold sm:text-lg" style={{ color: "var(--secondary-text)" }}>{item.question}</h3>
              <p className="text-sm leading-7 sm:text-[15px]" style={{ color: "var(--secondary-text)" }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
(AquaPureFAQ1 as typeof AquaPureFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow", "title", "titleHighlight", "items"];
(AquaPureFAQ1 as typeof AquaPureFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
