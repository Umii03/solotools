import GeneralCalculatorPage from "../components/GeneralCalculatorPage";

export const metadata = {
  title: "Percentage Calculator Online Free",
  description: "Calculate percentages, find what percent one number is of another, or calculate percentage change.",
  alternates: {
    canonical: "/percentage-calculator/",
  },
  openGraph: {
    title: "Percentage Calculator Online Free | SoloTools",
    description: "Calculate percentages, find what percent one number is of another, or calculate percentage change.",
    url:
      "https://solotools-1ou.pages.dev/percentage-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GeneralCalculatorPage
      title="Percentage Calculator"
      description="Calculate percentages, find what percent one number is of another, or calculate percentage change."
      canonicalPath="/percentage-calculator/"
      mode="percentage"
      infoTitle="Calculate common percentages"
      infoText="Use SoloTools to find a percentage of a number, determine what percentage one value represents of another, or measure percentage increase and decrease."
      howToTitle="How to calculate a percentage"
      howTo={["Decide which of the three questions you are asking: what is X percent of a number, what percent is one number of another, or how much something changed in percent.", "Enter the two values involved, for example the part and the whole, or the old value and the new value.", "Read the result instantly. The calculator updates as you type, so you can adjust the numbers and compare outcomes.", "For a percentage of a number, sanity-check with a round figure first: 10 percent is a tenth, so 10 percent of 250 must be 25."]}
      sections={[{"title": "The three percentage questions, in plain language", "paragraphs": ["Almost every percentage problem is one of three shapes. First, a percentage OF a number: a 15 percent tip on a bill, or 40 percent of a budget already spent. The formula is number multiplied by percent divided by 100. Second, one number AS a percentage of another: 45 correct answers out of 60 questions is 45 divided by 60, times 100, which is 75 percent. Third, percentage CHANGE between an old and a new value: a price rising from 80 to 100 is an increase of 20 on a base of 80, which is 25 percent, not 20 percent. Confusing the second and third shapes is the most common percentage mistake in everyday maths.", "Percentages also behave differently from percentage points. If an interest rate moves from 10 percent to 12 percent, that is a rise of 2 percentage points, but a 20 percent increase in the rate itself. News reports, salary negotiations and exam results all become clearer once you know which of the three questions is actually being asked."]}, {"title": "Where percentages show up every day", "paragraphs": ["Shopping discounts, exam scores, tax and VAT, tips, commission, battery and data usage, election results and business growth are all reported as percentages because they make different-sized quantities comparable. A store can sell twice as much as another and still grow more slowly in percentage terms. When you compare offers, always check the base: 50 percent off a price that was doubled last week is no bargain, and a small percentage of a large salary can be worth more than a large percentage of a small one."]}]}
      examples={{"title": "Worked examples", "items": [{"label": "What is 18 percent of 240?", "text": "240 x 18 / 100 = 43.2. Quick check: 10 percent is 24 and 20 percent is 48, so the answer must sit between them, closer to 48."}, {"label": "A price rises from 80 to 100", "text": "The change is 20, divided by the original 80, times 100, which is a 25 percent increase. If it later falls back from 100 to 80, that is a 20 percent decrease, because the base changed."}]}}
      faq={[{"q": "How do I find what percent one number is of another?", "a": "Divide the part by the whole and multiply by 100. For example, 30 out of 120 is 30 / 120 x 100 = 25 percent."}, {"q": "Why is a 50 percent gain followed by a 50 percent loss not break-even?", "a": "Because the base changes. 100 rising 50 percent becomes 150; 50 percent of 150 is 75, so the loss takes you to 75, not back to 100."}, {"q": "How do I calculate a percentage increase?", "a": "Subtract the old value from the new value, divide by the old value, and multiply by 100. Use the decrease version with the values reversed when the number went down."}, {"q": "What is the difference between percent and percentage points?", "a": "Percentage points measure the simple difference between two percentages. A rate moving from 5 percent to 7 percent rose by 2 percentage points, which is a 40 percent relative increase."}]}
    />
  );
}
