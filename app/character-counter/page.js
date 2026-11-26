import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "Character Counter Online Free",
  description: "Count characters with and without spaces, words, lines, sentences, and paragraphs.",
  alternates: {
    canonical: "/character-counter/",
  },
  openGraph: {
    title: "Character Counter Online Free | SoloTools",
    description: "Count characters with and without spaces, words, lines, sentences, and paragraphs.",
    url:
      "https://solotools-1ou.pages.dev/character-counter/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="Character Counter"
      description="Count characters with and without spaces, words, lines, sentences, and paragraphs."
      canonicalPath="/character-counter/"
      mode="character"
      section="Free text tool"
      infoTitle="Check text length instantly"
      infoText="Use the character counter for social posts, forms, metadata, writing limits, and other text-length checks."
      howToTitle="How to count characters with this tool"
      howTo={["Paste or type your text into the box above; the character totals update with every keystroke.", "Check both the count with spaces and the count without spaces, because platforms and briefs use both conventions.", "Trim or extend the text in place until it fits the limit you are working to, watching the figure change live.", "Copy the finished text into your form, post or document once the count is within range."]}
      sections={[{"title": "Character limits you meet every day", "paragraphs": ["Character limits shape a surprising amount of writing: social posts, search-result titles and descriptions, SMS messages, form fields, product names on marketplaces, and the 150-to-160-character summaries that decide whether anyone clicks your page in Google results. A meta description that runs long is simply cut off mid-sentence by the search engine, which looks careless and loses clicks. Counting characters while you write, instead of after, is the difference between editing deliberately and discovering the limit when the form refuses to submit.", "SMS is the strictest everyday case: a standard text message holds 160 characters, but adding a single emoji or a character outside the basic GSM alphabet switches the message to a Unicode encoding that holds only 70 characters per segment, and long messages are billed as several. Writers of alerts, marketing texts and verification messages use a counter for exactly this reason."]}, {"title": "With spaces or without spaces?", "paragraphs": ["The two figures answer different questions. Limits set by software almost always count everything, including spaces, because that is what the field stores. Limits set by people, such as an editor asking for 1,000 characters of copy, sometimes mean letters only. When a brief is ambiguous, the with-spaces figure is the safer one to obey, since it is always the larger number. Note also that a line break counts as a character in most systems, and pasted text from a word processor can smuggle in double spaces and non-breaking spaces that inflate the count invisibly; if a total looks oddly high, that is the first thing to check."]}]}
      examples={{"title": "Counting examples", "items": [{"label": "A short social post", "text": "\"New stock just landed - free delivery this weekend only!\" is 56 characters including spaces and 48 without, comfortably inside a 280-character post limit with room for a link and hashtags."}, {"label": "An SMS with an emoji", "text": "A 90-character message that includes one emoji is encoded as Unicode, so it is charged as two segments (70 + 20) rather than fitting the single 160-character GSM allowance."}]}}
      faq={[{"q": "Why are there two different character counts?", "a": "One counts every character including spaces; the other excludes spaces. Platforms and briefs use both conventions, so the tool shows each and you can match the one your limit refers to."}, {"q": "Do line breaks count as characters?", "a": "In most systems, yes: each new line adds at least one character. Pasting text with many short lines can therefore use more of a limit than expected."}, {"q": "Is my text uploaded or stored?", "a": "No. The counting is done locally in your browser, and nothing you paste is sent to a SoloTools server."}, {"q": "How many characters fit in a text message?", "a": "A standard SMS segment holds 160 basic characters, or 70 when the message contains emoji or special characters that force Unicode encoding."}]}
    />
  );
}
