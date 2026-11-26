import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "Base64 Encoder and Decoder Online",
  description: "Encode UTF-8 text to Base64 or decode Base64 back into readable text.",
  alternates: {
    canonical: "/base64-encoder-decoder/",
  },
  openGraph: {
    title: "Base64 Encoder and Decoder Online | SoloTools",
    description: "Encode UTF-8 text to Base64 or decode Base64 back into readable text.",
    url:
      "https://solotools-1ou.pages.dev/base64-encoder-decoder/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="Base64 Encoder & Decoder"
      description="Encode UTF-8 text to Base64 or decode Base64 back into readable text."
      canonicalPath="/base64-encoder-decoder/"
      mode="base64"
      section="Developer tool"
      infoTitle="Convert text to and from Base64"
      infoText="Base64 is commonly used to represent binary or text data using printable characters. This tool supports Unicode text through UTF-8."
      howToTitle="How to encode and decode Base64"
      howTo={["Paste the text you want to encode, or the Base64 string you want to decode, into the box above.", "Choose Encode to turn plain text into Base64, or Decode to turn Base64 back into readable text.", "Copy the result. If decoding fails, check that the input is complete Base64 and has not been truncated or mixed with extra text.", "Remember that Base64 is an encoding, not encryption: anyone who receives the string can decode it instantly."]}
      sections={[{"title": "What Base64 is actually for", "paragraphs": ["Base64 exists to move binary data safely through systems designed for text. Email was built for plain ASCII, so attachments travel as Base64; web pages embed small images directly in HTML or CSS as Base64 data URIs; and API tokens, keys and JSON payloads are frequently wrapped in it. The scheme represents every three bytes of data as four characters drawn from a 64-character alphabet of letters, digits, plus and slash, with equals signs padding the end. That conversion makes the data about a third larger, which is the price of compatibility.", "Because developers meet it constantly, recognising Base64 on sight is a useful skill: long strings ending in one or two equals signs, using only that limited alphabet, are almost certainly Base64. Decoding a mystery string is a routine debugging step when inspecting tokens, webhook payloads and email source."]}, {"title": "Encoding is not security", "paragraphs": ["The most important fact about Base64 is what it does not do. It provides no confidentiality at all: decoding requires no key and no password, so a Base64 string in a config file, a URL or a JWT header is effectively public text. A JSON Web Token, for example, is three Base64 sections joined by dots, and its first two sections can be read by anyone who pastes them into a decoder, which is by design, since the signature, not secrecy, is what protects a token. Never treat Base64 as a way to hide passwords, keys or personal data; use real encryption or hashing for anything that must stay secret, and treat encoded credentials in code as exposed credentials."]}]}
      examples={{"title": "Encoding examples", "items": [{"label": "The word \"SoloTools\"", "text": "Encodes to U29sb1Rvb2xz. Note there is no padding because the input length divides neatly into groups of three bytes."}, {"label": "The word \"Hi\"", "text": "Encodes to SGk= . The single equals sign is padding, added because two input bytes leave the final group one character short."}]}}
      faq={[{"q": "Is Base64 the same as encryption?", "a": "No. Base64 is a reversible encoding with no key. Anyone can decode it instantly, so never use it to protect passwords or secrets."}, {"q": "Why does my decoded text look garbled?", "a": "The original data was probably binary, such as an image or a compressed file, rather than text. Base64 of binary data decodes back to bytes, not readable words."}, {"q": "Why does the encoded text end with equals signs?", "a": "Equals signs are padding that complete the final group of four characters when the input length is not a multiple of three bytes. One or two can appear; never more."}, {"q": "Is the text I paste uploaded?", "a": "No. Encoding and decoding happen in your browser, so tokens and payloads stay on your device while you inspect them."}]}
    />
  );
}
