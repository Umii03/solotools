import PdfRasterToolClient from "./PdfRasterToolClient";
import ToolContentSections from "./ToolContentSections";
import SiteFooter from "./SiteFooter";
import PdfEditToolClient from "./PdfEditToolClient";
import OrganizePdfClient from "./OrganizePdfClient";

export default function PdfPowerToolPage({
  title,
  description,
  canonicalPath,
  mode,
  group,
  infoTitle,
  infoText,
  howTo,
  howToTitle,
  sections,
  examples,
  faq,
  faqHeading,
  note,
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: `https://solotools-1ou.pages.dev${canonicalPath}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description,
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <header className="border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="/" aria-label="SoloTools home">
            <img
              src="/solotools-logo.png"
              alt="SoloTools"
              className="h-9 w-auto sm:h-10"
            />
          </a>

          <nav className="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
            <a href="/pdf-tools/" className="text-slate-950">
              PDF Tools
            </a>

            <a href="/image-tools/">
              Image Tools
            </a>

            <a href="/tools/">
              All Tools
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Free browser PDF tool
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {description}
          </p>

          <p className="mt-3 text-sm font-semibold text-green-700">
            Files are processed locally in your browser.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          {group === "raster" && (
            <PdfRasterToolClient mode={mode} />
          )}

          {group === "edit" && (
            <PdfEditToolClient mode={mode} />
          )}

          {group === "organize" && (
            <OrganizePdfClient />
          )}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <h2 className="text-3xl font-bold">
            {infoTitle}
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            {infoText}
          </p>

          {note && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
              <strong>Important:</strong> {note}
            </div>
          )}
        </div>
      </section>

      <ToolContentSections
        howToTitle={howToTitle}
        howTo={howTo}
        sections={sections}
        examples={examples}
        faq={faq}
        faqHeading={faqHeading}
      />

      <section className="mx-auto max-w-4xl px-5 py-12">
        <h2 className="text-2xl font-bold">
          More PDF Tools
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="/compress-pdf/"
            className="rounded-2xl border border-slate-200 p-5 font-semibold"
          >
            Compress PDF
          </a>

          <a
            href="/organize-pdf/"
            className="rounded-2xl border border-slate-200 p-5 font-semibold"
          >
            Organize PDF
          </a>

          <a
            href="/pdf-to-jpg/"
            className="rounded-2xl border border-slate-200 p-5 font-semibold"
          >
            PDF to JPG
          </a>

          <a
            href="/watermark-pdf/"
            className="rounded-2xl border border-slate-200 p-5 font-semibold"
          >
            Watermark PDF
          </a>
        </div>

        <a
          href="/pdf-tools/"
          className="mt-6 inline-flex font-semibold text-blue-700 hover:underline"
        >
          Browse all PDF Tools -&gt;
        </a>
      </section>
      <SiteFooter />
    </main>
  );
}