import FormatConverterLanding from "../components/FormatConverterLanding";

export const metadata = {
  title: "PNG to JPG Converter",
  description: "Convert PNG images to JPG online for free. Choose JPG quality and download the converted image directly from your browser.",
  keywords: [
    "png to jpg", "png to jpeg", "png to jpg converter", "convert png to jpg", "image converter"
  ],
  alternates: {
    canonical: "/png-to-jpg/",
  },
  openGraph: {
    title: "PNG to JPG Converter | SoloTools",
    description: "Convert PNG images to JPG online for free. Choose JPG quality and download the converted image directly from your browser.",
    url: "https://solotools-1ou.pages.dev/png-to-jpg/",
    type: "website",
  },
};

export default function ConverterPage() {
  return (
    <FormatConverterLanding
      title="PNG to JPG Converter"
      description="Convert PNG images to JPG online for free. Choose JPG quality and download the converted image directly from your browser."
      sourceLabel="PNG"
      sourceMime="image/png"
      outputLabel="JPG"
      outputMime="image/jpeg"
      outputExtension="jpg"
      qualityEnabled={true}
      canonicalPath="/png-to-jpg/"
      whyText="JPG is widely supported and can be useful for photographs or situations where a smaller lossy image is more practical than a lossless PNG."
      specialNote="JPG does not support transparent pixels. Transparent areas in the original PNG are placed on a white background during conversion."
      sections={[{"title": "Why PNG files are often too heavy for everyday sharing", "paragraphs": ["PNG was designed for exactness, not economy. It stores every pixel losslessly, which is perfect for logos, screenshots and graphics with transparency, but wasteful for photographs: a phone screenshot or exported design can weigh several megabytes even though most of that data is invisible detail. JPG was built for exactly this content. It analyses the image and discards subtle information the human eye barely registers, routinely shrinking photos by 80 to 95 percent with no visible difference at normal viewing sizes. Converting PNG to JPG is therefore the standard first step before uploading images to websites, marketplaces, forms and email.", "The trade-off is that JPG is a one-way door for two PNG features: transparency and perfect fidelity. Transparent pixels must be flattened onto a background colour, and the lossy encoding means the JPG should be treated as a delivery copy, not a master. Keep the original PNG for editing, and export JPGs from it whenever you need a lightweight version."]}, {"title": "Choosing the right quality setting", "paragraphs": ["Quality around 80 to 90 percent is the sweet spot for most photographs: files shrink dramatically while the image still looks clean on screens. Drop lower only for thumbnails and previews where small size matters more than detail. Watch text and logos inside the image, because sharp high-contrast edges are where JPG compression shows first, as slight fuzziness or halos. If an image contains important small text, convert at high quality, or keep that particular graphic as PNG. After converting, view the result at 100 percent once; if it looks right there, it will look right anywhere it is shared."]}]}
      examples={{"title": "Typical conversion outcomes", "items": [{"label": "Phone screenshot", "text": "A 3.5 MB PNG screenshot typically converts to a JPG of 300 to 500 KB at good quality, which uploads quickly to forms and chat apps while staying perfectly readable."}, {"label": "Logo with transparency", "text": "A transparent PNG logo flattens onto a background when converted, so check the result on the colour it will actually sit on. If you still need transparency, keep using the PNG."}]}}
      extraFaq={[{"q": "What happens to transparent parts of my PNG?", "a": "JPG cannot store transparency, so transparent areas are flattened onto a solid background in the converted file. If your design depends on transparency, PNG or WebP is the better format."}, {"q": "Will the JPG look worse than the PNG?", "a": "At a sensible quality setting, photographs look virtually identical on screen. The differences appear mainly around sharp text and line edges, and when the same JPG is re-saved many times."}, {"q": "Should I convert screenshots that contain text?", "a": "You can, but use a high quality setting so the text stays crisp, and check the result at full size. For archival copies of important screens, keep the PNG as well."}]}
    />
  );
}
