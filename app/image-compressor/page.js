import ImageCompressorTool from "../components/ImageCompressorTool";
import ToolContentSections from "../components/ToolContentSections";

export const metadata = {
  title: "Free Image Compressor - JPG, PNG & WebP",
  description:
    "Compress JPG, PNG, and WebP images online for free. Adjust quality and process images directly in your browser.",
  keywords: [
    "image compressor",
    "compress image",
    "jpg compressor",
    "png compressor",
    "webp compressor",
    "reduce image size",
  ],
  alternates: {
    canonical: "/image-compressor/",
  },
  openGraph: {
    title: "Free Image Compressor | SoloTools",
    description:
      "Reduce JPG, PNG, and WebP image file sizes directly in your browser.",
    url: "https://solotools-1ou.pages.dev/image-compressor/",
    type: "website",
  },
};

export default function ImageCompressorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SoloTools Image Compressor",
    url: "https://solotools-1ou.pages.dev/image-compressor/",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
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

          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <a href="/image-tools/" className="text-slate-950">
              Image Tools
            </a>

            <a href="/calculators/" className="hover:text-slate-950">
              Calculators
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Browser-based image optimization
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Free Image Compressor
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Reduce JPG, PNG, or WebP file size directly in your browser.
            Choose quality and output format without uploading the image
            to SoloTools.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <ImageCompressorTool />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <h2 className="text-3xl font-bold">
            How image compression works
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            JPG and WebP can use adjustable lossy compression. Lower quality
            normally reduces file size further, while higher quality preserves
            more visual detail.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            PNG uses lossless encoding, so its quality slider is disabled.
            If a PNG is too large, WebP output may provide a much smaller file.
          </p>
        </div>
      </section>

      <ToolContentSections
        howToTitle="How to compress an image"
        howTo={["Add a JPG, PNG or WebP image using the picker above. The file is loaded locally; nothing is uploaded to SoloTools.", "Choose your output format and, for JPG and WebP, set the quality slider. Start around 80 percent for a good balance of size and clarity.", "Process the image and compare the new file size with the original shown by the tool.", "If the result still looks clean, you can try a slightly lower quality for an even smaller file. Download the version that looks right."]}
        sections={[{"title": "Where smaller images actually matter", "paragraphs": ["Image weight is one of the most common hidden problems on the web. A product photo straight from a phone can be 4 MB, and a page with ten of them forces visitors to download 40 MB before they can shop. That means slow pages, failed uploads on weak connections, and forms that reject attachments over their size limit. Compressing images before uploading them to a store, a marketplace listing, a school portal or a job application removes that friction, and visitors on mobile data will feel the difference immediately.", "Compression is also about storage discipline. Screenshots, scanned documents and exported designs accumulate quickly; keeping an optimised copy for sharing and the original only when you truly need it keeps folders, email accounts and cloud drives from filling with near-duplicate heavy files."]}, {"title": "Lossy, lossless and choosing a format", "paragraphs": ["JPG and WebP use lossy compression: they discard detail your eye is unlikely to miss, and the quality slider controls how much. WebP usually reaches a smaller file than JPG at the same visual quality. PNG is lossless, so a quality slider has nothing to trade; a photographic PNG will stay large, and converting it to WebP or JPG is the effective way to shrink it. A practical rule: photographs go to JPG or WebP, graphics that must stay pixel-perfect stay PNG, and anything with transparency that must be small goes to WebP."]}]}
        examples={{"title": "What results to expect", "items": [{"label": "Phone photo, 4.2 MB JPG", "text": "Recompressed at 80 percent quality, the same photo typically lands between 700 KB and 1.2 MB, with no visible difference on a phone or laptop screen."}, {"label": "PNG screenshot, 2.8 MB", "text": "Saved as WebP at good quality it often drops under 400 KB. Saved back as PNG it barely changes, because PNG compression is lossless."}]}}
        faq={[{"q": "Will compression make my image blurry?", "a": "At moderate quality settings, no visible blurring occurs for normal viewing. Very low quality settings do soften detail, which is why it is worth previewing the result before downloading."}, {"q": "Why does the quality slider not work for PNG?", "a": "PNG encoding is lossless, so there is no quality-versus-size trade to adjust. To shrink a PNG significantly, output it as JPG or WebP instead."}, {"q": "Can I compress several images with the same settings?", "a": "SoloTools also offers batch image tools in the Image Tools collection, where a queue of images can share one output format and quality setting."}, {"q": "Are my images uploaded for compression?", "a": "No. The compression runs in your browser with JavaScript, so your photos and documents remain on your device."}]}
      />

      <section className="mx-auto max-w-4xl px-5 py-12">
        <h2 className="text-2xl font-bold">
          Related Image Tools
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <a
            href="/image-converter/"
            className="rounded-2xl border border-slate-200 p-5"
          >
            <h3 className="font-bold">Image Converter</h3>
          </a>

          <a
            href="/image-resizer/"
            className="rounded-2xl border border-slate-200 p-5"
          >
            <h3 className="font-bold">Image Resizer</h3>
          </a>

          <a
            href="/image-tools/"
            className="rounded-2xl border border-slate-200 p-5"
          >
            <h3 className="font-bold">All Image Tools</h3>
          </a>
        </div>
      </section>
    </main>
  );
}
