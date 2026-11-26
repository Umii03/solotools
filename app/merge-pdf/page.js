import PdfToolPage from "../components/PdfToolPage";

export const metadata = {
  title: "Merge PDF Online Free",
  description: "Combine multiple PDF files into one document directly in your browser.",
  alternates: {
    canonical: "/merge-pdf/",
  },
  openGraph: {
    title: "Merge PDF Online Free | SoloTools",
    description: "Combine multiple PDF files into one document directly in your browser.",
    url: "https://solotools-1ou.pages.dev/merge-pdf/",
    type: "website",
  },
};

export default function Page() {
  return (
    <PdfToolPage
      title="Merge PDF"
      description="Combine multiple PDF files into one document directly in your browser."
      canonicalPath="/merge-pdf/"
      mode="merge"
      imageType="all"
      infoTitle="Combine PDFs without uploading them"
      infoText="Select two or more PDF documents and SoloTools copies their pages into one new PDF locally in your browser."
      howToTitle="How to merge PDF files"
      howTo={["Add two or more PDF files using the file picker above. You can select several documents at once from your device.", "Check the order of the files in the list. Pages are combined in exactly the order shown, so put the document that should come first at the top.", "Click the merge button and wait a moment while your browser copies every page into a single new PDF.", "Download the merged PDF and open it once to confirm the pages flow correctly before you delete or archive the originals."]}
      sections={[{"title": "When merging PDFs makes sense", "paragraphs": ["Merging is the fastest way to turn scattered documents into one file that is easy to send, print and store. Common examples include combining a signed contract with its annexes, joining monthly invoices into a single yearly record, putting scanned ID pages into one upload for an application form, and assembling chapters, worksheets or reports that were exported separately. One combined file also avoids the classic problem of an email recipient opening attachments in the wrong order or missing one entirely.", "Because SoloTools merges files locally, the original documents are never changed. The tool copies pages into a brand-new PDF, so you can experiment with order and combinations and simply merge again if the result is not what you expected."]}, {"title": "Tips for a clean merged document", "paragraphs": ["Rename your files before merging so their names reflect the order you want, for example 01-cover.pdf, 02-contract.pdf and 03-appendix.pdf. If the source PDFs have very different page sizes, the merged file keeps each page at its original size, which is normal but worth knowing before printing. For very large collections, merge in smaller batches of ten to fifteen files first, then merge the batch results together. Finally, if the combined file turns out too big to email, run it through the Compress PDF tool afterwards to shrink it."]}]}
      faq={[{"q": "Is there a limit to how many PDFs I can merge?", "a": "There is no fixed SoloTools limit. The practical limit is your device memory, because everything runs in your browser. Merging dozens of ordinary documents is fine; extremely large scanned files are easier to handle in smaller batches."}, {"q": "Will merging reduce the quality of my PDFs?", "a": "No. Pages are copied into the new document without re-encoding, so text, images and vector graphics keep their original quality and file characteristics."}, {"q": "Are my files uploaded to a server?", "a": "No. The merge happens entirely in your browser using JavaScript. Your documents never leave your device, which makes this tool suitable for contracts, invoices and personal paperwork."}, {"q": "Can I merge password-protected PDFs?", "a": "Protected or encrypted PDFs cannot be read by the browser until the protection is removed by the file owner. Merge unprotected copies instead."}, {"q": "Does the order of files matter?", "a": "Yes. The merged document follows the order of the file list exactly, starting with the first file you added. Review the list before merging so the pages read in the right sequence."}]}
    />
  );
}
