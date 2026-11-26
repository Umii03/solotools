import GeneralCalculatorPage from "../components/GeneralCalculatorPage";

export const metadata = {
  title: "Discount Calculator Online Free",
  description: "Calculate a discount amount and final sale price from the original price and discount percentage.",
  alternates: {
    canonical: "/discount-calculator/",
  },
  openGraph: {
    title: "Discount Calculator Online Free | SoloTools",
    description: "Calculate a discount amount and final sale price from the original price and discount percentage.",
    url:
      "https://solotools-1ou.pages.dev/discount-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GeneralCalculatorPage
      title="Discount Calculator"
      description="Calculate a discount amount and final sale price from the original price and discount percentage."
      canonicalPath="/discount-calculator/"
      mode="discount"
      infoTitle="Calculate sale prices quickly"
      infoText="Enter an original price and discount percentage to see how much you save and the final price after the discount."
      howToTitle="How to calculate a discount"
      howTo={["Enter the original price of the item exactly as shown before any sale reduction.", "Enter the discount percentage from the sale tag, for example 30 for 30 percent off.", "Read the amount you save and the final price you will actually pay at checkout.", "If a store adds a further reduction at the till, run the calculator again using the first discounted price as the new starting price."]}
      sections={[{"title": "Stacked discounts do not add up the way they look", "paragraphs": ["A tag that says 40 percent off, then an extra 20 percent off at checkout, is not 60 percent off. The second discount applies to the already reduced price: 100 becomes 60 after the first cut, and 20 percent off 60 leaves 48, a total saving of 52 percent. Retailers know the combined figure sounds bigger than it is, which is exactly why this calculator is useful in the aisle: enter each stage separately and compare the true final price with other stores rather than comparing headline percentages.", "The same caution applies to inflated reference prices. A discount is only meaningful relative to a genuine original price, so if an item is permanently on sale, judge it by the final amount you pay and what competitors charge for the same product, not by the percentage printed in red."]}, {"title": "Working out discounts in your head", "paragraphs": ["For quick estimates, find 10 percent by moving the decimal point one place, then build from there: 30 percent is three times that, 5 percent is half of it, and 25 percent is a quarter of the price. To find the final price directly, subtract the discount percent from 100 and calculate that percentage of the original: for 35 percent off, you pay 65 percent, so multiply the price by 0.65. These shortcuts get you within a few units instantly, and you can confirm the exact figure here before paying."]}]}
      examples={{"title": "Worked examples", "items": [{"label": "A jacket at 120 with 25 percent off", "text": "The saving is 120 x 0.25 = 30, so the final price is 90. If a further 10 percent comes off at the till, the price falls to 81, a total saving of 32.5 percent, not 35 percent."}, {"label": "Groceries at 84 with 15 percent off", "text": "The discount is 12.60, so you pay 71.40. Quick check: 10 percent is 8.40 and 5 percent is 4.20, which add up to the same 12.60."}]}}
      faq={[{"q": "How do I calculate the final price after a discount?", "a": "Multiply the original price by (100 minus the discount percent) divided by 100. For 20 percent off, multiply by 0.8."}, {"q": "Is 50 percent off plus 50 percent off free?", "a": "No. The second half-price applies to the reduced price: 100 becomes 50, then 25. The total saving is 75 percent, not 100 percent."}, {"q": "How do I find the original price from a sale price?", "a": "Divide the sale price by (1 minus the discount as a decimal). A sale price of 60 after 25 percent off means an original of 60 / 0.75 = 80."}, {"q": "Does the discount apply before or after tax?", "a": "That depends on the store and country. Many retailers discount the price first and then apply sales tax to the reduced amount; check your receipt to see which method was used."}]}
    />
  );
}
