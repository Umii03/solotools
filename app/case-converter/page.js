import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "Case Converter Online Free",
  description: "Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case, or kebab-case.",
  alternates: {
    canonical: "/case-converter/",
  },
  openGraph: {
    title: "Case Converter Online Free | SoloTools",
    description: "Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case, or kebab-case.",
    url:
      "https://solotools-1ou.pages.dev/case-converter/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="Case Converter"
      description="Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case, or kebab-case."
      canonicalPath="/case-converter/"
      mode="case"
      section="Free text tool"
      infoTitle="Change text capitalization quickly"
      infoText="Convert existing text into common writing and programming case styles without manually rewriting it."
      howToTitle="How to convert text case"
      howTo={["Paste the text you want to change into the box above; it is processed instantly in your browser.", "Choose the style you need: UPPER CASE, lower case, Title Case, Sentence case, or one of the other formats offered.", "Review the converted text, especially names and abbreviations, because automatic title casing cannot know which words are proper nouns.", "Copy the result back into your document, headline, code file or post."]}
      sections={[{"title": "The main case styles and where each belongs", "paragraphs": ["Title Case capitalises the first letter of most words and is the standard for headlines, book titles and page headings in American publishing; British style often prefers sentence case for the same jobs, which is why two professional sites can look different while both are correct. Sentence case capitalises only the first word and proper nouns, and it is the default for modern web interfaces, buttons and article titles at many large publications because it reads quickly and looks calm. UPPER CASE is for short labels, warnings and acronyms; whole paragraphs in capitals are measurably harder to read and are perceived as shouting online. lower case everywhere is a deliberate casual style in branding and messaging, but it has no place in formal documents.", "Programmers meet two more styles constantly: camelCase and snake_case for naming variables and files. Converting a phrase like \"customer order total\" into customerOrderTotal or customer_order_total by hand is error-prone across a long list, which is why a converter earns its place in a developer's bookmarks."]}, {"title": "What converters cannot decide for you", "paragraphs": ["Case rules have exceptions no tool can infer. Title case conventions disagree about small words: most styles lowercase articles and short prepositions (a, the, of, in) unless they start the title, but capitalise prepositions of four or more letters in some style guides. Acronyms such as NASA or API should stay fully capitalised, brand names keep their own styling (iPhone, eBay), and a word after a colon often takes a capital in titles. Run the conversion first, then scan the result for names, brands and acronyms and fix those by hand; it takes seconds and is what separates tidy headlines from obviously machine-made ones."]}]}
      examples={{"title": "One phrase, five styles", "items": [{"label": "The phrase: the quick brown fox", "text": "Title Case: The Quick Brown Fox. Sentence case: The quick brown fox. UPPER CASE: THE QUICK BROWN FOX. camelCase: theQuickBrownFox. snake_case: the_quick_brown_fox."}, {"label": "A headline cleaned up", "text": "Pasted as \"HOW TO BAKE BREAD AT HOME\" from a caps-lock draft, sentence case gives \"How to bake bread at home\", ready to publish without retyping a word."}]}}
      faq={[{"q": "What is the difference between Title Case and Capitalize Each Word?", "a": "Capitalizing every word also capitalises small words like a, the and of. True title case styles usually keep short articles and prepositions lowercase unless they begin the title."}, {"q": "Can I convert a whole document at once?", "a": "Yes, paste as much text as you need. Very long documents are handled fine because the conversion runs locally in your browser."}, {"q": "Will the converter fix my grammar too?", "a": "No, it changes letter case only. Spelling, punctuation and wording stay exactly as you wrote them, so proofread the result as you normally would."}, {"q": "Is my text sent anywhere?", "a": "No. Conversion happens on your device, which makes the tool safe for drafts, headlines and unpublished work."}]}
    />
  );
}
