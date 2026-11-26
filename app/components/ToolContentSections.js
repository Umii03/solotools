// Shared editorial content sections for tool pages.
//
// Every prop is optional. When a page passes none of them this component
// renders nothing, so pages keep their previous layout until they are
// individually deepened with unique content.
//
// Props:
//   howToTitle - heading for the steps section (default "How to use this tool")
//   howTo      - array of step strings, rendered as numbered cards
//   sections   - array of { title, text } or { title, paragraphs: [...] }
//   examples   - { title?, intro?, items?: [{ label, text }],
//                  table?: { columns: [...], rows: [[...]] } }
//   faq        - array of { q, a }; rendered visibly and emitted as
//                FAQPage JSON-LD structured data
//   faqHeading - heading for the FAQ block

export default function ToolContentSections({
  howToTitle = "How to use this tool",
  howTo,
  sections,
  examples,
  faq,
  faqHeading = "Frequently asked questions",
}) {
  const hasHowTo = Array.isArray(howTo) && howTo.length > 0;
  const hasSections = Array.isArray(sections) && sections.length > 0;
  const hasExamples =
    examples &&
    ((Array.isArray(examples.items) && examples.items.length > 0) ||
      (examples.table &&
        Array.isArray(examples.table.rows) &&
        examples.table.rows.length > 0));
  const hasFaq = Array.isArray(faq) && faq.length > 0;

  if (!hasHowTo && !hasSections && !hasExamples && !hasFaq) {
    return null;
  }

  const faqSchema = hasFaq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
    : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      {hasHowTo && (
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-4xl px-5 py-12">
            <h2 className="text-3xl font-bold">{howToTitle}</h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {howTo.map((step, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-sm font-semibold text-blue-600">
                    Step {index + 1}
                  </p>

                  <p className="mt-2 leading-7 text-slate-600">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasSections &&
        sections.map((section, index) => (
          <section
            key={index}
            className={
              index % 2 === 0
                ? "mx-auto max-w-4xl px-5 py-12"
                : "border-y border-slate-200 bg-slate-50"
            }
          >
            {index % 2 === 0 ? (
              <>
                <h2 className="text-3xl font-bold">{section.title}</h2>

                {(section.paragraphs || [section.text])
                  .filter(Boolean)
                  .map((paragraph, pIndex) => (
                    <p key={pIndex} className="mt-4 leading-7 text-slate-600">
                      {paragraph}
                    </p>
                  ))}
              </>
            ) : (
              <div className="mx-auto max-w-4xl px-5 py-12">
                <h2 className="text-3xl font-bold">{section.title}</h2>

                {(section.paragraphs || [section.text])
                  .filter(Boolean)
                  .map((paragraph, pIndex) => (
                    <p key={pIndex} className="mt-4 leading-7 text-slate-600">
                      {paragraph}
                    </p>
                  ))}
              </div>
            )}
          </section>
        ))}

      {hasExamples && (
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-4xl px-5 py-12">
            <h2 className="text-3xl font-bold">
              {examples.title || "Worked examples"}
            </h2>

            {examples.intro && (
              <p className="mt-4 leading-7 text-slate-600">{examples.intro}</p>
            )}

            {Array.isArray(examples.items) && examples.items.length > 0 && (
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {examples.items.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <h3 className="font-bold">{item.label}</h3>

                    <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            )}

            {examples.table &&
              Array.isArray(examples.table.rows) &&
              examples.table.rows.length > 0 && (
                <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50">
                        {examples.table.columns.map((column, index) => (
                          <th key={index} className="px-4 py-3 font-bold">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {examples.table.rows.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="border-b border-slate-100 last:border-0"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="px-4 py-3 text-slate-600"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        </section>
      )}

      {hasFaq && (
        <section className="mx-auto max-w-4xl px-5 py-12">
          <h2 className="text-3xl font-bold">{faqHeading}</h2>

          <div className="mt-7 space-y-6">
            {faq.map((item, index) => (
              <div key={index}>
                <h3 className="text-lg font-bold">{item.q}</h3>

                <p className="mt-2 leading-7 text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
