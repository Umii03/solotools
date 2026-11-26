import WebToolkitPage from "../components/WebToolkitPage";

export const metadata = {
  title: "Meta Tag Generator",
  description: "Generate common HTML title, description, canonical, robots, and keyword metadata.",
  alternates: {
    canonical: "/meta-tag-generator/",
  },
  openGraph: {
    title: "Meta Tag Generator | SoloTools",
    description: "Generate common HTML title, description, canonical, robots, and keyword metadata.",
    url: "https://solotools-1ou.pages.dev/meta-tag-generator/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <WebToolkitPage
      title={"Meta Tag Generator"}
      description={"Generate common HTML title, description, canonical, robots, and keyword metadata."}
      canonicalPath={"/meta-tag-generator/"}
      mode={"meta"}
      howToTitle="How to generate meta tags"
      howTo={["Enter your page title and a description written for humans: what the page offers, in one or two sentences, within roughly 150 to 160 characters.", "Add the canonical URL of the page, exactly as visitors should reach it, including the trailing slash if your site uses one.", "Set the robots instruction: index, follow is right for normal pages; noindex suits private, duplicate or thank-you pages.", "Generate the tags, copy the block into the head section of your page, and check the result with a search preview or validation tool before publishing."]}
      sections={[{"title": "What each tag actually does", "paragraphs": ["The title tag is the single strongest on-page ranking signal and becomes the clickable headline in search results, so it should name the topic first and the brand second, in about 50 to 60 characters before truncation. The meta description does not rank the page directly, but it is your advert in the results: a specific, honest summary with a reason to click earns traffic that a keyword list never will. The canonical tag tells search engines which URL is the master version when the same content is reachable several ways, preventing your own pages from competing with each other. Robots meta tags control indexing itself, which is powerful and dangerous in equal measure: a stray noindex on an important page removes it from Google entirely.", "Keywords meta, by contrast, is ignored by major search engines for ranking and survives mainly as a legacy field. Spend your effort on the title, description and canonical, which this generator covers, and on Open Graph tags if you add them, since those control how the page looks when shared on social platforms."]}, {"title": "Mistakes that quietly cost traffic", "paragraphs": ["Duplicating the same title and description across many pages is the most common error: every page then competes for the same searches and none describes itself accurately. Write per page, using the page's own topic words. A second mistake is keyword stuffing, cramming repeated terms into the description, which search engines may rewrite or ignore. A third is forgetting that results are mostly viewed on phones, where even less text fits, so the first 100 characters of a description must carry the message alone. After publishing, inspect how the page actually appears in search results after a week or two and adjust the description if Google is showing something better or worse than what you wrote."]}]}
      examples={{"title": "Before and after", "items": [{"label": "Weak description", "text": "\"Welcome to our website. We sell shoes, shoe accessories and more. Click here for shoes.\" It wastes its opening on a greeting, repeats one word and gives no reason to choose this store."}, {"label": "Strong description", "text": "\"Handmade leather shoes in sizes 35 to 48, shipped free within two days. Read 4,000+ verified reviews and find your fit with our size guide.\" Specific, benefit-led and complete in about 140 characters."}]}}
      faq={[{"q": "How long should a meta description be?", "a": "Around 150 to 160 characters on desktop, and less on mobile. Longer text is not penalised, but the excess is cut off in results, so put the key message first."}, {"q": "Do meta keywords help SEO?", "a": "No. Google and Bing ignore the keywords meta tag for ranking. It does no harm in small doses, but time spent on it is better spent on the title and description."}, {"q": "What is a canonical URL?", "a": "The single address you declare as the main version of a page. It consolidates ranking signals when the page is also reachable with tracking parameters, a www prefix, or a duplicate path."}, {"q": "When should I use noindex?", "a": "On pages that should not appear in search: checkout and thank-you pages, internal search results, login screens and thin duplicates. Never apply it sitewide or to pages you want found."}]}
    />
  );
}
