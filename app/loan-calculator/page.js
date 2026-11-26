import GeneralCalculatorPage from "../components/GeneralCalculatorPage";

export const metadata = {
  title: "Loan Payment Calculator Online",
  description: "Estimate monthly loan payments, total repayment, and total interest from loan amount, interest rate, and term.",
  alternates: {
    canonical: "/loan-calculator/",
  },
  openGraph: {
    title: "Loan Payment Calculator Online | SoloTools",
    description: "Estimate monthly loan payments, total repayment, and total interest from loan amount, interest rate, and term.",
    url:
      "https://solotools-1ou.pages.dev/loan-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GeneralCalculatorPage
      title="Loan Calculator"
      description="Estimate monthly loan payments, total repayment, and total interest from loan amount, interest rate, and term."
      canonicalPath="/loan-calculator/"
      mode="loan"
      infoTitle="Estimate fixed monthly loan payments"
      infoText="This calculator uses the standard fixed-payment amortization formula. Results are estimates and do not include lender fees, insurance, taxes, or other charges."
      howToTitle="How to calculate a loan repayment"
      howTo={["Enter the amount you plan to borrow, not the full price of what you are buying; subtract any deposit you pay upfront.", "Add the annual interest rate (APR) from the lender's offer and the repayment period in months or years.", "Read the monthly payment, the total amount you will repay, and the total interest cost of the loan.", "Shorten the term or reduce the amount and recalculate to see how quickly the total interest falls."]}
      sections={[{"title": "Understanding the true cost of a loan", "paragraphs": ["The amount borrowed is only part of the story. A loan's real cost is the total interest paid across the whole term, and it grows quickly with time: interest is charged on the outstanding balance every month, so a loan repaid over five years costs far more than the same loan cleared in two, even at the same rate. Comparing two offers by monthly payment alone is misleading, because a longer term always lowers the payment while raising the total cost. Compare the total repayment figure and the APR, which folds the interest rate into one comparable number.", "Fees matter too. Arrangement fees, early-repayment charges and compulsory insurance can make a low-rate loan more expensive than it looks. This calculator covers principal and interest, which is the right basis for comparing the core offers; add any known fees before you sign."]}, {"title": "How lenders split your payments", "paragraphs": ["Most loans are amortising: each fixed payment covers the month's interest first, and the remainder reduces the balance. Early payments are mostly interest, later payments mostly principal. That is why settling a loan early saves real money, and why making one extra payment a year, where allowed, shortens the term noticeably. It also means that after paying for a year you may still owe most of the original amount, which is normal and not a sign anything is wrong. Check the total interest figure here before borrowing so the cost is a decision, not a surprise."]}]}
      examples={{"title": "Worked examples", "items": [{"label": "Borrowing 20,000 at 8 percent over 5 years", "text": "The monthly payment is about 406, total repayment about 24,331, so the loan costs roughly 4,331 in interest."}, {"label": "The same 20,000 over 3 years", "text": "The payment rises to about 627 a month, but total interest drops to roughly 2,560, saving about 1,771 compared with the 5-year term."}]}}
      faq={[{"q": "What is APR and why does it matter?", "a": "APR is the yearly cost of borrowing expressed as one percentage, designed to make offers comparable. A lower APR with similar fees generally means a cheaper loan."}, {"q": "Why is my monthly payment lower but the loan more expensive?", "a": "A longer term spreads the debt over more months, reducing each payment, but interest is charged for longer, so the total cost rises."}, {"q": "Should I borrow over the longest term available?", "a": "Only if the monthly budget truly requires it. The longest term almost always carries the highest total interest, so choose the shortest term whose payment you can afford reliably."}, {"q": "Does this calculator include fees or insurance?", "a": "No, it calculates principal and interest from the amount, rate and term you enter. Add any arrangement fees or insurance premiums the lender charges to compare full costs."}]}
    />
  );
}
