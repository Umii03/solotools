import ColorTimeToolPage from "../components/ColorTimeToolPage";

export const metadata = {
  title: "Color Contrast Checker",
  description: "Check color contrast ratios and common WCAG AA and AAA thresholds.",
  alternates: {
    canonical: "/color-contrast-checker/",
  },
  openGraph: {
    title: "Color Contrast Checker | SoloTools",
    description: "Check color contrast ratios and common WCAG AA and AAA thresholds.",
    url: "https://solotools-1ou.pages.dev/color-contrast-checker/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <ColorTimeToolPage
      title={"Color Contrast Checker"}
      description={"Check color contrast ratios and common WCAG AA and AAA thresholds."}
      canonicalPath={"/color-contrast-checker/"}
      categoryName={"Color Tools"}
      categoryHref={"/color-tools/"}
      mode={"contrast"}
      howToTitle="How to check colour contrast"
      howTo={["Enter the text (foreground) colour and the background colour as hex values, or pick them with the colour controls above.", "Read the contrast ratio, which is expressed like 4.5:1, and the pass or fail verdicts for the WCAG levels.", "If it fails, adjust the text colour darker or lighter in small steps rather than swapping colours randomly; small changes move the ratio quickly.", "Recheck after every change, and test your real combinations: body text, headings, buttons and links each need their own check."]}
      sections={[{"title": "What the ratio means and what WCAG requires", "paragraphs": ["Contrast ratio compares the relative brightness of two colours, from 1:1 for identical colours to 21:1 for black on white. The Web Content Accessibility Guidelines turn that into thresholds: normal text needs at least 4.5:1 to pass level AA, the standard most laws and procurement policies reference, while large text (roughly 24 px, or 19 px bold) needs 3:1 because bigger letterforms stay legible at lower contrast. Level AAA raises the bar to 7:1 for normal text. These are not aesthetic opinions; low contrast is the most common accessibility failure on the web, and it affects far more people than colour-blindness alone, including anyone reading a phone in sunlight or using an ageing screen.", "Notice what the checker cannot judge: it compares two flat colours. Text over photographs, gradients or patterns has a different contrast at every point, so test against the lightest and darkest parts of the image behind the text, or add a solid overlay or shadow until the worst case passes."]}, {"title": "Fixing a failing combination", "paragraphs": ["You rarely need a new brand colour; you need a better shade of the one you have. Darken a failing text colour step by step toward black, or lighten it toward white on dark backgrounds, keeping the hue, because hue barely affects the ratio while lightness dominates it. Grey text is the usual offender: light grey on white may sit near 2:1, and moving it two or three shades darker typically reaches 4.5:1 while still looking like a deliberate secondary tone. Check hover and disabled states too, but remember disabled controls are exempt from WCAG contrast requirements, whereas placeholder text inside form fields is not, despite how often it is styled too faint to read."]}]}
      examples={{"title": "Real combinations, measured", "items": [{"label": "Mid-grey text (#777777) on white", "text": "Ratio about 4.48:1. It just misses AA for normal text, which is why this exact grey is a famous near-miss. One step darker, #767676, reaches about 4.54:1 and passes."}, {"label": "White text on a medium blue button (#2563EB)", "text": "Ratio about 5.2:1, passing AA for normal text. The same white text on a light sky blue (#38BDF8) falls to roughly 2.2:1 and fails at any size."}]}}
      faq={[{"q": "What contrast ratio do I need for body text?", "a": "At least 4.5:1 for WCAG AA, which is the level most accessibility regulations require. Large text needs 3:1, and AAA raises normal text to 7:1."}, {"q": "Does colour-blindness change the requirement?", "a": "The ratio is about brightness difference, not hue, so a passing pair stays distinguishable for most colour-vision deficiencies. Still, never rely on colour alone to convey meaning; add labels, icons or underlines."}, {"q": "Why does my light grey text fail?", "a": "Because grey on white has low brightness difference by design. Light greys commonly used for secondary text sit between 1.6:1 and 3:1. Darken the grey until the checker passes; the visual change is subtle."}, {"q": "Should logos and brand colours pass too?", "a": "Logos are exempt from WCAG contrast rules, and purely decorative elements are too. Text, icons that carry meaning, and the visible parts of controls are not exempt."}]}
    />
  );
}
