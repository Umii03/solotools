import PdfPowerToolPage from "../components/PdfPowerToolPage";

export const metadata = {
  title: "PDF to JPG Converter Online Free",
  description: "Convert every PDF page into a JPG image and download the results as a ZIP file.",
  alternates: {
    canonical: "/pdf-to-jpg/",
  },
  openGraph: {
    title: "PDF to JPG Converter Online Free | SoloTools",
    description: "Convert every PDF page into a JPG image and download the results as a ZIP file.",
    url: "https://solotools-1ou.pages.dev/pdf-to-jpg/",
    type: "website",
  },
};

export default function Page() {
  return (
    <PdfPowerToolPage
      title="PDF to JPG Converter"
      description="Convert every PDF page into a JPG image and download the results as a ZIP file."
      canonicalPath="/pdf-to-jpg/"
      mode="jpg"
      group="raster"
      infoTitle="Turn PDF pages into JPG images"
      infoText="Choose the rendering resolution and JPEG quality. Each PDF page becomes a separate JPG image."
      note=""
      howToTitle="How to convert PDF pages to JPG images"
      howTo={["Upload the PDF whose pages you want as images. The file is opened locally in your browser.", "Start the conversion. Each page of the document is rendered as a separate JPG image.", "Wait for all pages to finish rendering, especially on longer documents where every page is processed in turn.", "Download the images and check the first and last page so you know the full document converted as expected."]}
      sections={[{"title": "When a JPG is more useful than a PDF", "paragraphs": ["Images fit places PDFs do not. A single page converted to JPG can be pasted into a presentation slide, posted on social media, inserted into a Word document, sent as a quick chat preview, or used as a thumbnail for a report. Designers convert pages to images when they need a visual reference in a graphics tool, and support teams do it to show a customer exactly which page or form field they mean without asking them to open a whole document.", "Converting is also a simple compatibility fix: some older systems, messaging apps and embedded viewers display images reliably but handle PDFs poorly. A JPG of the key page guarantees the other person sees what you see."]}, {"title": "Quality and size notes", "paragraphs": ["A PDF page can be rendered at different resolutions. Higher resolution gives crisper text and larger files; lower resolution is fine for previews and thumbnails. Because rendering happens page by page in your browser, very long documents take longer and use more memory, so for a 200-page file consider splitting it first and converting only the section you need. Remember that a JPG is a picture of the page: text inside it is no longer selectable, editable or searchable, so keep the original PDF as your master document."]}]}
      faq={[{"q": "Does every page become a separate image?", "a": "Yes. Each page of the PDF is rendered as its own JPG file, in page order, so a 10-page document produces 10 images."}, {"q": "Will the images be sharp enough to read small text?", "a": "Pages are rendered at a resolution suitable for reading and sharing. For very dense pages, zoom in after downloading to check the smallest print before you rely on the image."}, {"q": "Is my PDF uploaded anywhere?", "a": "No. Rendering happens locally in your browser. Private documents stay on your device throughout the conversion."}, {"q": "Can I convert just one page of a long PDF?", "a": "The converter processes the document you give it. For a single page, split the PDF first and convert the one-page result."}, {"q": "Why are some converted files large?", "a": "Pages with photos or complex graphics render into heavier JPGs. If size matters, a lower-detail use such as a preview usually tolerates a smaller image, or you can compress the JPG afterwards with the Image Compressor."}]}
    />
  );
}