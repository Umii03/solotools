import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "JSON Formatter and Validator Online",
  description: "Format, minify, and validate JSON directly in your browser.",
  alternates: {
    canonical: "/json-formatter/",
  },
  openGraph: {
    title: "JSON Formatter and Validator Online | SoloTools",
    description: "Format, minify, and validate JSON directly in your browser.",
    url:
      "https://solotools-1ou.pages.dev/json-formatter/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="JSON Formatter & Validator"
      description="Format, minify, and validate JSON directly in your browser."
      canonicalPath="/json-formatter/"
      mode="json"
      section="Developer tool"
      infoTitle="Format and validate JSON"
      infoText="Paste JSON to pretty-print it, minify it, or check whether the JSON syntax is valid."
      howToTitle="How to format and validate JSON"
      howTo={["Paste your JSON into the box above. It can be a single minified line from an API response or a whole configuration file.", "Run the formatter to pretty-print it with consistent indentation, which makes nested objects and arrays readable at a glance.", "If the JSON is invalid, use the error to find the problem line: the usual culprits are trailing commas, single quotes and unquoted keys.", "Copy the formatted result, or minify it back into one line when you need compact JSON for a request or config value."]}
      sections={[{"title": "Why JSON arrives unreadable", "paragraphs": ["APIs and log files deliver JSON minified onto one line because machines do not need whitespace and smaller payloads travel faster. Humans debugging that output face a wall of text where one missing bracket hides among ten thousand characters. Pretty-printing restores the structure: each object and array gets its own lines, indentation shows nesting depth, and a mismatched level becomes visible immediately. Validation is the other half of the job. Strict JSON forbids trailing commas, single-quoted strings, comments and unquoted property names, all of which JavaScript itself tolerates, so code that works in a script can still be invalid as data; a validator catches that before the receiving system rejects it at runtime.", "A formatter is also a quiet security habit: pasting an unknown payload into a readable tree makes unexpected fields obvious, whether that is a token that should not be logged or personal data an API returned that you never asked for."]}, {"title": "Reading the structure once it is formatted", "paragraphs": ["Work from the outside in. The top level is usually an object holding a few keys, one of which contains the array or nested object you actually need. Indentation is a map: anything at the same depth is a sibling, anything deeper belongs to the item above it. When you are hunting a value, note its full path, such as user.address.city, because that is how you will reference it in code. If the formatted output still looks enormous, the data itself is probably a long list of similar records, and formatting just the first record tells you the shape of all of them."]}]}
      examples={{"title": "Before and after", "items": [{"label": "Minified input", "text": "{\"user\":{\"id\":42,\"name\":\"Ayesha\",\"roles\":[\"admin\",\"editor\"],\"active\":true}} arrives as one line that is hard to scan and harder to debug."}, {"label": "Formatted output", "text": "The same data expands into an indented tree where user, id, name, roles and active each sit on their own line, so a missing role or a wrong value stands out immediately."}]}}
      faq={[{"q": "What makes JSON invalid?", "a": "The most common causes are trailing commas after the last item, single quotes instead of double quotes, unquoted keys, and comments. JSON also requires true, false and null in lowercase."}, {"q": "Is my JSON uploaded to a server?", "a": "No. Formatting and validation run in your browser, which matters because real API payloads often contain tokens and personal data that should not be pasted into remote services."}, {"q": "What is the difference between formatting and minifying?", "a": "Formatting adds indentation and line breaks for humans; minifying removes all optional whitespace for machines. Both describe exactly the same data."}, {"q": "Can this fix broken JSON automatically?", "a": "It can show you where the structure breaks, but automatic fixing is risky because a tool cannot know whether a missing comma or a missing value was intended. Correct the highlighted area manually."}]}
    />
  );
}
