import FormatConverterLanding from "../components/FormatConverterLanding";

export const metadata = {
  title: "JPG to PNG Converter",
  description: "Convert JPG images to PNG online for free. Keep the original dimensions and process the image directly in your browser.",
  keywords: [
    "jpg to png", "jpg to png converter", "convert jpg to png", "jpeg to png", "image converter"
  ],
  alternates: {
    canonical: "/jpg-to-png/",
  },
  openGraph: {
    title: "JPG to PNG Converter | SoloTools",
    description: "Convert JPG images to PNG online for free. Keep the original dimensions and process the image directly in your browser.",
    url: "https://solotools-1ou.pages.dev/jpg-to-png/",
    type: "website",
  },
};

export default function ConverterPage() {
  return (
    <FormatConverterLanding
      title="JPG to PNG Converter"
      description="Convert JPG images to PNG online for free. Keep the original dimensions and process the image directly in your browser."
      sourceLabel="JPG"
      sourceMime="image/jpeg"
      outputLabel="PNG"
      outputMime="image/png"
      outputExtension="png"
      qualityEnabled={false}
      canonicalPath="/jpg-to-png/"
      whyText="PNG is useful when you need a lossless format for graphics, editing workflows, screenshots, or applications that specifically require PNG files."
      specialNote="Converting a JPG to PNG does not restore image information that was previously removed by JPG compression. The converted PNG preserves the pixels available in the JPG."
      sections={[{"title": "JPG and PNG store images very differently", "paragraphs": ["JPG uses lossy compression designed for photographs: it discards fine detail the eye is unlikely to notice, which keeps files small but means every re-save loses a little more quality. PNG uses lossless compression, so every pixel is preserved exactly. That is why a screenshot, logo or diagram saved as JPG often shows fuzzy edges and speckled artefacts around text, while the same image as PNG stays crisp. Converting a JPG to PNG does not restore detail that JPG already threw away, but it stops any further loss: from that point on, edits and re-saves keep the image exactly as it is.", "PNG also supports transparency and JPG does not. If you plan to place an image over a coloured background, cut out a product photo, or feed the image into a design tool, working in PNG avoids the white-box problem and gives other software a cleaner file to work with."]}, {"title": "When converting to PNG is the right call", "paragraphs": ["Choose PNG when the image contains text, line art, interface screenshots or sharp edges that JPG tends to smear, when you need a master copy for repeated editing, or when a platform or print workflow specifically requests PNG. Expect the file to grow: a photographic JPG converted to PNG can become several times larger, because PNG faithfully stores detail JPG discarded. For purely photographic images that will only be displayed online, staying with JPG (or WebP) is usually the more practical choice, and the Image Compressor can reduce those files far more effectively than a format change."]}]}
      examples={{"title": "Typical conversion outcomes", "items": [{"label": "Screenshot with text", "text": "A 300 KB JPG screenshot of a settings screen converts to a PNG of roughly 900 KB. The size grows, but text edges stop degrading when the image is edited and re-saved later."}, {"label": "Product photo for editing", "text": "A JPG product shot converted to PNG becomes a safe working file: you can crop it, place it on different backgrounds and export copies without the quality slowly eroding at each step."}]}}
      extraFaq={[{"q": "Will converting JPG to PNG improve the quality?", "a": "It cannot recover detail the JPG already lost, and existing compression artefacts stay visible. What it does is freeze the image at its current quality so future edits and saves cause no further loss."}, {"q": "Why is the PNG file so much bigger?", "a": "PNG is lossless and stores every pixel faithfully, while JPG throws detail away to save space. Photographic content therefore expands a lot; graphics with flat colours expand much less."}, {"q": "Does the PNG get transparency?", "a": "Only if the source had transparent information to preserve. A normal JPG photo has no transparency, so its PNG version is fully opaque, just in PNG format."}]}
    />
  );
}
