import ImageResizerTool from "../components/ImageResizerTool";
import ToolContentSections from "../components/ToolContentSections";

export const metadata = {
  title: "Free Image Resizer - Resize JPG, PNG & WebP",
  description:
    "Resize JPG, PNG, and WebP images online for free. Change width and height while optionally keeping the original aspect ratio.",
  keywords: [
    "image resizer",
    "resize image",
    "resize jpg",
    "resize png",
    "resize webp",
    "change image dimensions",
  ],
  alternates: {
    canonical: "/image-resizer/",
  },
  openGraph: {
    title: "Free Image Resizer | SoloTools",
    description:
      "Resize JPG, PNG, and WebP images directly in your browser.",
    url: "https://solotools-1ou.pages.dev/image-resizer/",
    type: "website",
  },
};

export default function ImageResizerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SoloTools Image Resizer",
    url: "https://solotools-1ou.pages.dev/image-resizer/",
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
            Browser-based image resizing
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Free Image Resizer
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Change image width and height directly in your browser.
            Keep the original aspect ratio or enter custom dimensions.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <ImageResizerTool />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-12">
          <h2 className="text-3xl font-bold">
            Resize images without uploading them
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            The resize operation runs locally in your browser. Enter the
            dimensions you need, optionally lock the aspect ratio, and download
            the resized image.
          </p>
        </div>
      </section>

      <ToolContentSections
        howToTitle="How to resize an image"
        howTo={["Load the JPG, PNG or WebP image you want to resize with the picker above. It opens locally in your browser.", "Enter the new width and height in pixels. Keep the aspect ratio locked unless you deliberately want to stretch or crop the proportions.", "Apply the resize and check the preview and the resulting dimensions before saving.", "Download the resized image. If the file is still too heavy for its destination, compress it afterwards with the Image Compressor."]}
        sections={[{"title": "Pixels, aspect ratio and why images distort", "paragraphs": ["Every digital image is a grid of pixels with a fixed width-to-height relationship called its aspect ratio. A 4000 by 3000 photo has a 4:3 ratio; a 1920 by 1080 frame is 16:9. When you force an image into new dimensions with a different ratio without cropping, the content stretches and people look wider or taller than they should. Locking the aspect ratio means you only choose one dimension and the tool calculates the other, so the picture keeps its natural proportions. That is the right default for almost every resize.", "Resizing down is safe: the tool discards pixels and the result stays sharp at its new size. Resizing up is different, because software cannot invent real detail; an enlarged image simply spreads the existing pixels over a bigger area and looks soft. If a platform asks for a minimum size larger than your image, a modest upscale is acceptable for backgrounds and banners, but not for product photos or documents people need to read."]}, {"title": "Common sizes worth knowing", "paragraphs": ["Many everyday requirements repeat: profile and avatar images are usually square, marketplace listings favour large squares around 1000 to 2000 pixels, website hero banners are wide rectangles such as 1920 by 1080, and ID or application photos follow strict dimensions set by the receiving organisation. Always resize a copy and keep your original untouched, so you can produce a different size later without compounding quality loss. When a site states a size in centimetres or inches plus a DPI value, convert it to pixels first (inches multiplied by DPI) and enter those pixel dimensions here."]}]}
        examples={{"title": "Resize examples", "items": [{"label": "Product photo for a listing", "text": "A 4000 by 3000 camera photo resized to 1600 pixels wide with the ratio locked becomes 1600 by 1200: large enough for zoom views, and a fraction of the original weight."}, {"label": "Banner from a portrait photo", "text": "A portrait image cannot become a wide 1920 by 1080 banner by resizing alone without distortion. Resize it to 1920 wide, then crop the height with the Image Cropper for a clean result."}]}}
        faq={[{"q": "Does resizing reduce the file size too?", "a": "Usually yes, because fewer pixels means less data, especially when you resize down significantly. For maximum savings, compress the resized image afterwards."}, {"q": "What does keeping the aspect ratio mean?", "a": "It means width and height change in the same proportion, so the image never looks stretched. Enter one dimension and the other is calculated for you."}, {"q": "Can I make a small image bigger without it looking bad?", "a": "Only slightly. Software cannot create detail that was never captured, so large upscales look soft. It is always better to start from the largest original you have."}, {"q": "Is my image uploaded to a server?", "a": "No. Resizing is done locally in your browser, and the resized file is generated on your device."}]}
      />

      <section className="mx-auto max-w-4xl px-5 py-12">
        <h2 className="text-2xl font-bold">
          Related Image Tools
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <a
            href="/image-compressor/"
            className="rounded-2xl border border-slate-200 p-5"
          >
            <h3 className="font-bold">Image Compressor</h3>
          </a>

          <a
            href="/image-converter/"
            className="rounded-2xl border border-slate-200 p-5"
          >
            <h3 className="font-bold">Image Converter</h3>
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
