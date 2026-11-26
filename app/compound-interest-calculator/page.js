import GrowthCalculatorPage from "../components/GrowthCalculatorPage";

export const metadata = {
  title: "Compound Interest Calculator",
  description: "Calculate compound growth, final balance, and total interest.",
  alternates: {
    canonical: "/compound-interest-calculator/",
  },
  openGraph: {
    title: "Compound Interest Calculator | SoloTools",
    description: "Calculate compound growth, final balance, and total interest.",
    url:
      "https://solotools-1ou.pages.dev/compound-interest-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GrowthCalculatorPage
      title="Compound Interest Calculator"
      description="Calculate compound growth, final balance, and total interest."
      canonicalPath="/compound-interest-calculator/"
      mode="compound"
      infoTitle="Calculate compound growth"
      infoText="Compound interest adds interest to the balance repeatedly according to the selected compounding frequency."
      note="Results are mathematical estimates and do not include taxes, fees, changing rates, or investment risk."
      howToTitle="How to calculate compound interest"
      howTo={["Enter your starting amount (the principal) and any regular monthly or yearly contribution you plan to add.", "Set the expected annual interest rate and the number of years the money will stay invested.", "Choose how often interest compounds if the option is shown; more frequent compounding grows money slightly faster.", "Read the final balance and the total interest earned, then try a longer period to see how powerfully time affects the result."]}
      sections={[{"title": "Why compounding is different from simple interest", "paragraphs": ["With simple interest you earn a return only on your original deposit. With compound interest, each period's interest is added to the balance, so the next period earns interest on a bigger amount, including on interest itself. The growth curve therefore bends upward: slow at first, then increasingly steep. This is why starting early beats saving more later for most people; a smaller amount invested for 30 years often ends larger than a bigger amount invested for 15, because the early money compounds for twice as many cycles.", "The formula is A = P(1 + r/n) raised to the power of n x t, where P is the principal, r the annual rate as a decimal, n the number of compounding periods per year and t the years. Regular contributions add a second engine on top: each deposit starts compounding from the moment it lands, so consistent monthly saving usually matters more than chasing a slightly higher rate."]}, {"title": "What compounding does to borrowing, too", "paragraphs": ["Compounding works against you on debts that are not being paid down. Credit-card balances and unpaid interest grow the same way savings do, which is why minimum payments clear balances so slowly. When you use this calculator, also run a negative scenario in your head: any high-interest debt you carry is compounding faster than typical investments grow, so clearing it is usually the highest-return financial move available. Remember that real investment returns vary year to year and inflation reduces purchasing power; treat projections as illustrations of the maths, not promises."]}]}
      examples={{"title": "Worked examples", "items": [{"label": "10,000 at 7 percent for 20 years", "text": "With annual compounding and no extra contributions, the balance grows to about 38,697. Roughly 28,697 of that is interest, nearly triple the original deposit."}, {"label": "Adding 200 a month", "text": "Contributing 200 monthly to the same scenario lifts the final balance to roughly 117,000, because every deposit compounds for the rest of the period."}]}}
      faq={[{"q": "How often should interest compound?", "a": "Monthly compounding grows money slightly faster than annual compounding at the same stated rate, but the difference is modest compared with the effect of time and contributions."}, {"q": "What is the Rule of 72?", "a": "Divide 72 by the annual rate to estimate how many years money takes to double. At 8 percent, that is about 9 years; at 6 percent, about 12 years."}, {"q": "Does this calculator account for tax or inflation?", "a": "No. It shows nominal growth from the figures you enter. Real purchasing power grows more slowly after inflation, and tax may apply to interest or gains depending on your country."}, {"q": "Why does starting earlier matter so much?", "a": "Because growth is exponential, the final years contribute the largest gains. Starting ten years earlier can add more than ten extra years of contributions would."}]}
    />
  );
}