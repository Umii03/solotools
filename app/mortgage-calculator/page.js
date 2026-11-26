import GrowthCalculatorPage from "../components/GrowthCalculatorPage";

export const metadata = {
  title: "Mortgage Calculator Online Free",
  description: "Estimate mortgage principal and monthly principal-and-interest payment.",
  alternates: {
    canonical: "/mortgage-calculator/",
  },
  openGraph: {
    title: "Mortgage Calculator Online Free | SoloTools",
    description: "Estimate mortgage principal and monthly principal-and-interest payment.",
    url:
      "https://solotools-1ou.pages.dev/mortgage-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GrowthCalculatorPage
      title="Mortgage Calculator"
      description="Estimate mortgage principal and monthly principal-and-interest payment."
      canonicalPath="/mortgage-calculator/"
      mode="mortgage"
      infoTitle="Estimate mortgage payments"
      infoText="Enter the home price, down payment, annual interest rate, and loan term to estimate the monthly principal-and-interest payment."
      note="This estimate excludes property taxes, insurance, fees, HOA costs, and other lender charges."
      howToTitle="How to estimate a mortgage payment"
      howTo={["Enter the home price and your down payment. The loan amount is the difference between the two.", "Add the annual interest rate your lender quotes and choose the loan term, commonly 15, 20 or 30 years.", "Read the estimated monthly principal-and-interest payment, plus the total interest over the full term.", "Try a second scenario with a shorter term or a larger down payment to see how much interest those choices save."]}
      sections={[{"title": "What a mortgage payment is made of", "paragraphs": ["A mortgage is repaid in equal monthly instalments, but each payment is split unevenly: in the early years most of it is interest, and only a small part reduces the balance. As the balance falls, the interest portion shrinks and more of each payment clears principal. This is why the total interest on a 30-year loan can approach the amount borrowed itself, and why even a slightly lower rate, negotiated at the start, is worth a large sum over the life of the loan. This calculator isolates the principal-and-interest part of the payment, which is the part determined purely by loan size, rate and term.", "The real monthly cost of owning is higher than this figure. Property taxes, home insurance, and in some countries mortgage insurance or service charges are added on top, and lenders assess affordability against that full amount. Use this estimate to compare loan structures, then add your local taxes and insurance for a true budget number before committing."]}, {"title": "Term length: the biggest lever you control", "paragraphs": ["Stretching a loan from 20 to 30 years lowers the monthly payment but dramatically increases total interest, because the balance is outstanding for a decade longer. A shorter term does the opposite: higher payments, far less interest, and equity built much faster. Many buyers compromise on 20 or 25 years, or take a longer term for safety but make voluntary overpayments, which shorten the loan in practice because extra payments reduce principal directly. Run both terms through the calculator with your real numbers; the difference in total interest is usually the most persuasive number in the whole decision."]}]}
      examples={{"title": "Worked example", "intro": "A home priced at 400,000 with a 20 percent down payment leaves a loan of 320,000.", "items": [{"label": "320,000 over 30 years at 6 percent", "text": "The monthly principal-and-interest payment is about 1,919, and total interest over the term is roughly 370,700, more than the loan itself."}, {"label": "The same loan over 15 years at 6 percent", "text": "The payment rises to about 2,700 a month, but total interest falls to roughly 166,100, saving around 204,600 compared with the 30-year term."}]}}
      faq={[{"q": "Does this estimate include taxes and insurance?", "a": "No. It covers principal and interest only. Add property tax, insurance and any lender fees to get your full monthly housing cost."}, {"q": "How much down payment should I make?", "a": "A larger down payment means a smaller loan, lower payments and less total interest, and in many markets 20 percent avoids mortgage insurance. Keep an emergency fund aside rather than putting every spare amount into the deposit."}, {"q": "Is a fixed or variable rate better?", "a": "This calculator assumes one fixed rate for the whole term. Variable rates can start lower but move with the market, so test a rate one or two points higher to see whether you could still afford the payment."}, {"q": "What happens if I overpay each month?", "a": "Overpayments reduce the principal directly, so the loan ends earlier and total interest falls. Even a modest monthly overpayment can cut years off a long term."}]}
    />
  );
}