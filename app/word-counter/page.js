import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "Word Counter Online Free",
  description: "Count words, characters, sentences, paragraphs, and estimated reading time instantly.",
  alternates: {
    canonical: "/word-counter/",
  },
  openGraph: {
    title: "Word Counter Online Free | SoloTools",
    description: "Count words, characters, sentences, paragraphs, and estimated reading time instantly.",
    url:
      "https://solotools-1ou.pages.dev/word-counter/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="Word Counter"
      description="Count words, characters, sentences, paragraphs, and estimated reading time instantly."
      canonicalPath="/word-counter/"
      mode="word"
      section="Free text tool"
      infoTitle="Count words as you type"
      infoText="Paste or type text to see live word and character statistics without sending your writing to a SoloTools server."
      howToTitle="How to count words with this tool"
      howTo={["Paste your text into the box above, or start typing and the counts update as you write.", "Read the live totals for words, characters, sentences and paragraphs, plus the estimated reading time.", "Edit the text in place to trim it toward a target length; the numbers change instantly with every edit.", "Copy the adjusted text back into your document, essay or post when the count is where you need it."]}
      sections={[{"title": "Why word counts matter more than they seem", "paragraphs": ["Word limits are everywhere once you start looking: university essays with a 10 percent allowance either side, job applications that ask for 500-word statements, article briefs priced per word, speech scripts timed by length, and product descriptions that must fit a layout. Reading time estimates come from the same count: an average adult reads roughly 200 to 250 words per minute silently, and speaks at only 130 to 150 words per minute, so a 1,000-word script is a seven-minute talk, not a five-minute one. Checking the count before you submit avoids the two classic failures: work rejected for being over the limit, and talks that overrun their slot.", "Writers also use counts as a drafting tool. A first paragraph that is longer than the rest of the introduction combined, or sentences averaging over 30 words, are patterns a counter helps you spot. Many editors aim for average sentences of 15 to 20 words in web writing, because long sentences are where readers quietly give up."]}, {"title": "How words are counted (and why tools disagree slightly)", "paragraphs": ["A counter treats a word as any run of characters separated by spaces, which sounds simple until hyphens, numbers and contractions appear. Most tools count \"well-known\" as one word and \"don't\" as one word, while some academic counters split them. Numbers like 2026 usually count as one word. Small differences between this tool, your word processor and a submission portal are therefore normal; if a limit is strict, leave yourself a small margin rather than landing exactly on the number. Character counts differ more visibly, because some tools include spaces and others do not, and both figures are shown here so you can match whichever your brief specifies."]}]}
      examples={{"title": "Useful length benchmarks", "items": [{"label": "A 5-minute speech", "text": "At a natural speaking pace of about 140 words per minute, five minutes needs roughly 700 words. Write 750 and rehearse once; speaking always runs slightly slower than reading."}, {"label": "A standard blog article", "text": "Most how-to articles land between 800 and 1,500 words, which is a 4 to 7 minute read. The reading-time figure above uses that same silent-reading pace."}]}}
      faq={[{"q": "Does the counter include spaces in the character count?", "a": "Both views matter, so the tool reports character totals you can compare with your brief. If a platform limits characters including spaces, use that figure and keep a small margin."}, {"q": "How is reading time calculated?", "a": "From the word count at an average silent reading speed of about 200 to 250 words per minute. Speaking time is longer, roughly 140 words per minute for a presentation pace."}, {"q": "Is my text saved or uploaded?", "a": "No. Counting happens in your browser, so essays, drafts and private documents never leave your device."}, {"q": "Why does my word processor show a different count?", "a": "Tools differ on hyphenated words, numbers and symbols. A difference of a few words on a long document is normal; strict limits deserve a small safety margin either way."}]}
    />
  );
}
