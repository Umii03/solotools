import GrowthUtilityPage from "../components/GrowthUtilityPage";

export const metadata = {
  title: "Secure Password Generator Online",
  description: "Generate secure random passwords with configurable length and character types.",
  alternates: {
    canonical: "/password-generator/",
  },
  openGraph: {
    title: "Secure Password Generator Online | SoloTools",
    description: "Generate secure random passwords with configurable length and character types.",
    url:
      "https://solotools-1ou.pages.dev/password-generator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GrowthUtilityPage
      title="Password Generator"
      description="Generate secure random passwords with configurable length and character types."
      canonicalPath="/password-generator/"
      mode="password"
      category="Developer tool"
      infoTitle="Generate random passwords locally"
      infoText="The generator uses your browser's cryptographic random-number API and lets you choose uppercase letters, lowercase letters, numbers, and symbols."
      howToTitle="How to generate a strong password"
      howTo={["Set the length first. Sixteen characters is a good everyday minimum; use 20 or more for email and banking accounts that protect everything else.", "Include a mix of uppercase, lowercase, numbers and symbols unless the site restricts which characters are allowed.", "Generate the password and save it immediately in a password manager. A strong password you cannot remember belongs in a vault, not on paper.", "Generate a different password for every account. Reuse is what turns one site's data breach into access to your whole digital life."]}
      sections={[{"title": "What actually makes a password strong", "paragraphs": ["Length matters more than cleverness. Every extra character multiplies the number of combinations an attacker must try, so a 16-character password of ordinary mixed characters is far stronger than an 8-character one full of symbols. Randomness is the second ingredient: humans choosing passwords pick predictable patterns, dictionary words, names and dates, and cracking software tries those first, billions at a time. A generator removes the human pattern entirely, drawing each character independently, which is why a generated password resists guessing in a way a memorable one rarely does.", "The maths is stark. An 8-character password drawn from letters and digits has about 218 trillion combinations, which modern hardware can exhaust in hours when a site's password database leaks in a weak format. At 16 characters the same alphabet gives roughly 47 thousand trillion trillion combinations, beyond any realistic brute-force attempt. Length is cheap; use it."]}, {"title": "Storing and using generated passwords safely", "paragraphs": ["A password manager is the partner tool: it stores each unique password encrypted and fills it in for you, so the only password you memorise is the manager's own master password, which should be long and never reused. Turn on two-factor authentication for important accounts as well, because it protects you even if a password leaks. Never send passwords by email or chat, never type them into a page that arrived from an unexpected link, and change a generated password immediately if a service announces a breach; generation makes replacement a ten-second job rather than a creative writing exercise."]}]}
      examples={{"title": "Strength comparison", "items": [{"label": "Summer2024! (human-chosen pattern)", "text": "Eleven characters, but built from a word, a year and a symbol in the exact pattern cracking tools try early. It is far weaker than it looks."}, {"label": "Generated 16-character password", "text": "A random mix such as a 16-character generated string has no pattern to exploit and would take an impractical amount of time to brute-force, which is the entire point."}]}}
      faq={[{"q": "How long should a password be?", "a": "At least 12 characters, and 16 or more for important accounts like email, banking and your password manager itself. Length is the cheapest security you can buy."}, {"q": "Are passwords generated here sent anywhere?", "a": "No. Generation uses your browser's own randomness on your device, and nothing is transmitted or stored by SoloTools. Save the password in your manager straight away."}, {"q": "Should I include symbols?", "a": "Yes when the site allows them, because a larger character set multiplies combinations. If a site bans symbols, compensate with extra length."}, {"q": "How often should I change my passwords?", "a": "Modern guidance is to change them when there is evidence of compromise, not on a fixed schedule, provided each one is unique and strong. Uniqueness does most of the protective work."}]}
    />
  );
}