import UtilityToolPage from "../components/UtilityToolPage";

export const metadata = {
  title: "UUID Generator Online Free",
  description: "Generate one or multiple random UUID version 4 identifiers directly in your browser.",
  alternates: {
    canonical: "/uuid-generator/",
  },
  openGraph: {
    title: "UUID Generator Online Free | SoloTools",
    description: "Generate one or multiple random UUID version 4 identifiers directly in your browser.",
    url:
      "https://solotools-1ou.pages.dev/uuid-generator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <UtilityToolPage
      title="UUID Generator"
      description="Generate one or multiple random UUID version 4 identifiers directly in your browser."
      canonicalPath="/uuid-generator/"
      mode="uuid"
      section="Developer tool"
      infoTitle="Generate UUID v4 values"
      infoText="Create random version 4 UUIDs for development, testing, sample data, database records, and application identifiers."
      howToTitle="How to generate a UUID"
      howTo={["Click generate above to create a fresh version 4 UUID instantly.", "Copy the identifier and paste it where you need it: a database record, an API resource, a file name or a test fixture.", "Generate as many as the task requires; each one is independent and effectively unique.", "If a system asks for a specific format, check whether it wants the hyphens kept, removed, or the value wrapped in braces, and adjust accordingly."]}
      sections={[{"title": "Why software uses UUIDs instead of counting numbers", "paragraphs": ["Sequential IDs (1, 2, 3) work until data is created in more than one place at once. Two servers, an offline mobile app and an import job would all try to claim the same next number. A UUID solves this by being so large, 128 bits, that independent systems can generate identifiers forever without coordinating and without colliding in practice. That is why UUIDs appear as database primary keys in distributed systems, as request and correlation IDs in logs, as idempotency keys that stop an API charging a customer twice, and as unguessable file names for uploads.", "The format is standardised: 32 hexadecimal digits displayed in five groups separated by hyphens, 8-4-4-4-12, totalling 36 characters. The version digit and variant bits inside the value tell software how it was generated. Version 4, the kind generated here, is built from random data, which is the right default unless a system specifically asks for time-ordered version 7 or a name-based version."]}, {"title": "How unique is unique enough?", "paragraphs": ["A version 4 UUID has about 122 bits of randomness, giving roughly 5.3 undecillion possible values. To have even a 50 percent chance of one collision, you would need to generate around 2.7 quintillion UUIDs; at a billion per second that takes over 80 years. In practical terms, systems worry about many things before UUID collisions. The realistic mistakes are mundane: reusing one UUID in two places by copy-paste, truncating it for display and then treating the short form as an ID, or comparing values case-sensitively when one system uppercases them. Generate fresh values, store them whole, and compare them case-insensitively."]}]}
      examples={{"title": "Where UUIDs show up", "items": [{"label": "Database primary key", "text": "A new customer record gets a UUID as its ID, so records created on different servers or imported later can be merged without renumbering anything."}, {"label": "Idempotency key for a payment", "text": "A checkout sends one UUID with its payment request. If the network retries, the payment provider recognises the same key and charges once, not twice."}]}}
      faq={[{"q": "What is the difference between a UUID and a GUID?", "a": "They are the same concept. GUID is Microsoft's name for the standardised UUID format, and the values are interchangeable."}, {"q": "Can two generated UUIDs ever be identical?", "a": "In theory yes, in practice effectively no. The random space is so large that collisions are not a realistic concern for any real system."}, {"q": "What does version 4 mean?", "a": "It means the value was generated from random data, rather than from a timestamp or a hashed name. Version 4 is the most widely used general-purpose type."}, {"q": "Should I use UUIDs in URLs?", "a": "They are safe to use and hard to guess, which prevents casual enumeration of records. They are longer and less friendly than numeric IDs, so many sites use them internally and show shorter references publicly."}]}
    />
  );
}
