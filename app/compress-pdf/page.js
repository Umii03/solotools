import PdfPowerToolPage from "../components/PdfPowerToolPage";

export const metadata = {
  title: "Compress PDF Online Free",
  description: "Reduce PDF file size directly in your browser using adjustable image quality and resolution.",
  alternates: {
    canonical: "/compress-pdf/",
  },
  openGraph: {
    title: "Compress PDF Online Free | SoloTools",
    description: "Reduce PDF file size directly in your browser using adjustable image quality and resolution.",
    url: "https://solotools-1ou.pages.dev/compress-pdf/",
    type: "website",
  },
};

export default function Page() {
  return (
    <PdfPowerToolPage
      title="Compress PDF"
      description="Reduce PDF file size directly in your browser using adjustable image quality and resolution."
      canonicalPath="/compress-pdf/"
      mode="compress"
      group="raster"
      infoTitle="Reduce PDF size without uploading it"
      infoText="SoloTools renders each PDF page locally, optimizes it as an image, and rebuilds a smaller PDF using your selected quality settings."
      note="Compression rebuilds pages as images. Searchable text, selectable text, hyperlinks, forms, and other interactive PDF features may be lost."
      howToTitle="How to compress a PDF"
      howTo={["Add the PDF you want to shrink with the file picker above. The document is read locally and never uploaded.", "Start the compression. The tool rebuilds the pages as optimised images at a size that balances readability with a much smaller file.", "Compare the new file size with the original once processing finishes, and preview the result to check that text is still easy to read.", "Download the compressed PDF. If it is still too large for your purpose, splitting it or removing unneeded pages first will reduce it further."]}
      sections={[{"title": "Why PDF files get so large", "paragraphs": ["Most oversized PDFs are large because of images, not text. A single scanned page saved as a full-colour image can weigh several megabytes, and a 50-page scan can easily exceed the 10 MB or 25 MB limits used by email services, job portals and government upload forms. Embedded fonts, uncompressed graphics and leftover editing data add to the total. Compression works by re-encoding those heavy page images at a more sensible resolution and quality, which is where nearly all of the savings come from.", "There is a trade-off to understand: this style of compression flattens each page into an image, so the text in the compressed file is no longer selectable or searchable. For documents that will be read or printed, that is usually fine. For contracts you need to edit, or records you search with Ctrl+F, keep the original as your master copy and treat the compressed version as the sending copy."]}, {"title": "Getting the best result", "paragraphs": ["Compress the final version of a document, after merging and page edits are done, so you only do it once. Check a dense page at 100% zoom after compression: small print, tables and signatures should still be legible. If a portal limit is very strict, combine strategies: delete blank pages, split the document into sections, then compress each part. And always keep the uncompressed original in your own storage, because image compression cannot be undone."]}]}
      faq={[{"q": "How much smaller will my PDF become?", "a": "It depends on the content. Image-heavy scans often shrink by 70 to 90 percent. Text-only PDFs are already compact, so the saving there is small."}, {"q": "Will text in the compressed PDF still be selectable?", "a": "No. Pages are rebuilt as optimised images, which is what makes the file so much smaller. The document reads and prints normally, but text cannot be selected or searched."}, {"q": "Is there a maximum file size?", "a": "There is no set SoloTools limit, but very large files need more memory because compression happens in your browser. If a huge file struggles, split it into parts and compress each part."}, {"q": "Are my documents uploaded for compression?", "a": "No. Everything runs locally in your browser, so private documents such as tax records, statements and contracts stay on your device."}, {"q": "Why did my compressed file come out larger?", "a": "That can happen with PDFs that were already highly optimised, especially small text-only files. In that case the original was already efficient and you should simply keep it."}]}
    />
  );
}