import PdfToolPage from "../components/PdfToolPage";

export const metadata = {
  title: "JPG to PDF Converter Online Free",
  description: "Convert one or multiple JPG images into a PDF document directly in your browser.",
  alternates: {
    canonical: "/jpg-to-pdf/",
  },
  openGraph: {
    title: "JPG to PDF Converter Online Free | SoloTools",
    description: "Convert one or multiple JPG images into a PDF document directly in your browser.",
    url: "https://solotools-1ou.pages.dev/jpg-to-pdf/",
    type: "website",
  },
};

export default function Page() {
  return (
    <PdfToolPage
      title="JPG to PDF Converter"
      description="Convert one or multiple JPG images into a PDF document directly in your browser."
      canonicalPath="/jpg-to-pdf/"
      mode="images"
      imageType="jpg"
      infoTitle="Create a PDF from JPG images"
      infoText="Select one or more JPG images and combine them into a single PDF document."
      howToTitle="How to convert JPG images to PDF"
      howTo={["Add one or more JPG or JPEG images with the file picker. Each image becomes a page in the finished document.", "Review the order of the images, because the first image becomes the first page, the second image the second page, and so on.", "Create the PDF and wait while your browser builds the document locally.", "Download the finished PDF and open it to confirm every image appears on its own page in the order you wanted."]}
      sections={[{"title": "Everyday reasons to turn images into a PDF", "paragraphs": ["Many official processes accept documents only as PDF, while phones produce JPG photos. Converting solves that mismatch: homework photographed page by page becomes one submittable file, product photos become a simple catalogue, receipts become a tidy expense record, and scanned form pages become a single upload instead of five separate attachments. A PDF also preserves the page order you chose, so the person receiving it reads the document the way you intended rather than in whatever order their photo app sorts the files.", "A PDF is also easier to print predictably. Each image sits on its own page at a consistent size, instead of spilling across pages the way loose images often do in a word processor."]}, {"title": "Getting sharper, smaller results", "paragraphs": ["Start with the clearest photos you have: flat, evenly lit, and shot straight-on so the page edges are square. Cropping away desks and backgrounds before converting both looks better and reduces file size. If the finished PDF is too large to send, the images were probably very high resolution; running the PDF through the Compress PDF tool afterwards will shrink it. For documents made of text, avoid re-photographing a screen, because moire patterns make pages hard to read; a direct scan or screenshot converts much more cleanly."]}]}
      faq={[{"q": "Can I put several JPGs into one PDF?", "a": "Yes. Add as many images as you need and each one becomes its own page in a single PDF, in the order shown in the list."}, {"q": "Does converting to PDF reduce image quality?", "a": "The images are embedded into the document pages. Very large photos may be scaled to fit the page, which is normal for document use and keeps the PDF a manageable size."}, {"q": "Are my images uploaded to a server?", "a": "No. The PDF is assembled in your browser, so personal documents such as ID photos, certificates and receipts never leave your device."}, {"q": "Can I convert PNG images as well?", "a": "This tool is aimed at JPG and JPEG photos. SoloTools also offers image-to-PDF options for other formats in the PDF tools collection."}, {"q": "What page size does the PDF use?", "a": "Pages are created to suit the images you add, so a portrait photo produces a portrait page and a landscape image a landscape page."}]}
    />
  );
}
