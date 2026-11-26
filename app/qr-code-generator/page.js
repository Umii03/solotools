import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "QR Code Generator Online Free",
  description: "Create a downloadable QR code from text or a URL directly in your browser.",
  alternates: {
    canonical: "/qr-code-generator/",
  },
  openGraph: {
    title: "QR Code Generator Online Free | SoloTools",
    description: "Create a downloadable QR code from text or a URL directly in your browser.",
    url:
      "https://solotools-1ou.pages.dev/qr-code-generator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="QR Code Generator"
      description="Create a downloadable QR code from text or a URL directly in your browser."
      canonicalPath="/qr-code-generator/"
      mode="qr"
      section="Developer tool"
      infoTitle="Create QR codes locally"
      infoText="Enter a URL or text, choose the image size and error correction level, then generate and download a PNG QR code."
      howToTitle="How to create a QR code"
      howTo={["Enter the content the code should carry: most often a website URL, but text, contact details and Wi-Fi credentials follow the same idea.", "Generate the code and check the preview. Make sure the link is exactly right, because a printed code cannot be edited later.", "Download the image at the largest size offered if you plan to print; a bigger source file stays sharp on posters and packaging.", "Test before you commit: scan the downloaded code with your own phone, on both Wi-Fi and mobile data, before printing a batch."]}
      sections={[{"title": "What a QR code can hold, and its limits", "paragraphs": ["A QR code is simply text drawn as a pattern, most famously a URL, but the standard also supports plain text, phone numbers, SMS and email shortcuts, Wi-Fi network credentials and contact cards (vCard). Capacity depends on content type and error-correction level: a short link fits easily, while several thousand characters produce a very dense code that phones struggle to scan, especially when printed small. That is why experienced designers keep the encoded content short, often using a short redirect link, and why a code that works on your screen can fail on a shop window if it is crammed with data.", "Error correction is the feature that lets QR codes survive real life. Codes can remain readable with up to about 30 percent of their area damaged, dirty or covered, which is also the trick that allows a logo to sit in the middle of a branded code. The trade-off is that higher error correction makes the pattern denser for the same content."]}, {"title": "Printing and placing codes that people actually scan", "paragraphs": ["Size and contrast decide whether a code works. As a rule, print a code at least 2 cm across for close scanning, and scale up with distance: a poster scanned from a metre away needs roughly 10 cm. Keep a quiet zone of blank space around the pattern, print dark modules on a light background, and avoid placing codes across folds, curves or glossy spots that reflect light. Finally, give people a reason and a fallback: a short line such as \"Scan to see the menu\" plus the plain web address underneath converts far better than a naked code, and it rescues everyone whose camera fails them."]}]}
      examples={{"title": "Good uses, sized right", "items": [{"label": "Restaurant table tent", "text": "A 3 cm code linking straight to the menu page, with the short web address printed beneath it. Small content, high contrast, scanned from 30 cm away."}, {"label": "Shop window poster", "text": "A 12 cm code linking to the store's offers page. The size matches the reading distance, and the link can be updated on the website without reprinting the poster."}]}}
      faq={[{"q": "Do QR codes expire?", "a": "A code generated from your own text or URL does not expire, because the information is inside the pattern itself. It works as long as the destination link stays live."}, {"q": "Can I change the link after printing?", "a": "Not for a static code like this one. The content is baked into the pattern. If you need editable destinations, encode a redirect link you control and change where it points."}, {"q": "Why will my phone not scan a code I made?", "a": "Usually the code is too dense for its printed size, the contrast is low, or the content is too long. Shorten the link, print it larger and keep a clear blank border around it."}, {"q": "Is it safe to encode Wi-Fi passwords?", "a": "The code reveals the password to anyone who scans it, which is the point for guests, but do not display such a code publicly. Use a guest network rather than your main one."}]}
    />
  );
}
