import PdfToolPage from "../components/PdfToolPage";

export const metadata = {
  title: "Split PDF Online Free",
  description: "Split one PDF into two separate documents at the page you choose.",
  alternates: {
    canonical: "/split-pdf/",
  },
  openGraph: {
    title: "Split PDF Online Free | SoloTools",
    description: "Split one PDF into two separate documents at the page you choose.",
    url: "https://solotools-1ou.pages.dev/split-pdf/",
    type: "website",
  },
};

export default function Page() {
  return (
    <PdfToolPage
      title="Split PDF"
      description="Split one PDF into two separate documents at the page you choose."
      canonicalPath="/split-pdf/"
      mode="split"
      imageType="all"
      infoTitle="Split a PDF at a specific page"
      infoText="Choose where Part 1 should end and SoloTools creates two separate PDF documents."
      howToTitle="How to split a PDF"
      howTo={["Upload the PDF you want to divide using the file picker above. The tool reads the document locally in your browser.", "Choose how to split it: extract a page range, pull out individual pages, or separate the document into parts, depending on what you need.", "Run the split and let your browser create the new, smaller PDF files from the pages you selected.", "Download the results and check that each new file starts and ends on the pages you expected."]}
      sections={[{"title": "Why split a PDF instead of sending the whole file", "paragraphs": ["Large PDFs often contain far more than the reader actually needs. A bank may only ask for one statement page, a teacher may want a single chapter from a workbook, and an employer may only need your certificates rather than a whole scanned bundle. Splitting lets you share exactly the relevant pages, which keeps uploads faster, respects other people's time and avoids exposing unrelated private pages that happen to sit in the same document.", "Splitting is also a practical fix for file-size limits. When an application portal rejects a 200-page scan, extracting the required section usually produces a small file that uploads without any loss of quality, because the pages themselves are copied rather than re-created."]}, {"title": "Page ranges explained", "paragraphs": ["Page numbers start at 1 for the first page of the document. A range such as 3-7 means pages three, four, five, six and seven in that order. If you are copying a range from a printed book, remember that the PDF page number and the number printed on the page itself often differ because covers and title pages are counted in the PDF but not in the book's numbering. Open the document, find the first content page, and count from there before you split."]}]}
      faq={[{"q": "Does splitting a PDF change the original file?", "a": "No. Your original PDF stays untouched on your device. The tool creates new PDF files containing only the pages you selected."}, {"q": "Will the split files keep the original quality?", "a": "Yes. Pages are copied, not re-rendered, so text stays selectable and images keep their original resolution in the extracted files."}, {"q": "Can I extract non-adjacent pages, like pages 2 and 9?", "a": "You can run the split more than once with different selections to collect individual pages. Each run produces a new file with the pages chosen for that run."}, {"q": "Is my PDF uploaded anywhere?", "a": "No. Splitting runs locally in your browser, so confidential documents such as statements, contracts and medical records never leave your device."}, {"q": "What if my PDF is scanned images rather than text?", "a": "Splitting still works, because the tool works at page level. Each extracted page will contain the same scanned image as the original document."}]}
    />
  );
}
