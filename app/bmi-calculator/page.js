import GrowthCalculatorPage from "../components/GrowthCalculatorPage";

export const metadata = {
  title: "BMI Calculator Online Free",
  description: "Calculate body mass index using metric or US units.",
  alternates: {
    canonical: "/bmi-calculator/",
  },
  openGraph: {
    title: "BMI Calculator Online Free | SoloTools",
    description: "Calculate body mass index using metric or US units.",
    url:
      "https://solotools-1ou.pages.dev/bmi-calculator/",
    type: "website",
  },
};

export default function Page() {
  return (
    <GrowthCalculatorPage
      title="BMI Calculator"
      description="Calculate body mass index using metric or US units."
      canonicalPath="/bmi-calculator/"
      mode="bmi"
      infoTitle="Calculate BMI from height and weight"
      infoText="BMI divides body weight by the square of height and is commonly used as a general adult screening measure."
      note="BMI is a general screening calculation and is not a medical diagnosis. Individual health assessment can require additional information."
      howToTitle="How to calculate your BMI"
      howTo={["Measure your weight in kilograms and your height in metres (or enter pounds and inches if you use imperial units).", "Enter both values above. Your BMI is calculated as weight divided by height squared.", "Read your BMI value and the category it falls into, from underweight through the healthy range to obese.", "For a meaningful picture, measure at a consistent time of day and track the trend over weeks rather than reacting to a single reading."]}
      sections={[{"title": "What BMI does and does not tell you", "paragraphs": ["Body Mass Index is a screening ratio, created for population statistics, that flags whether a person's weight is broadly in proportion to their height. The standard adult categories are: below 18.5 underweight, 18.5 to 24.9 healthy, 25 to 29.9 overweight, and 30 or above obese. It is quick, free and useful as a first indicator, which is why doctors and health surveys still use it as an opening question rather than a conclusion.", "BMI cannot see what the weight is made of. A muscular athlete and a sedentary person can share the same BMI with very different health profiles, because muscle is denser than fat. It also says nothing about where fat is carried, which matters for risk, and the standard cut-offs were developed largely on European populations; several health bodies suggest lower thresholds for South and East Asian adults. Children and teenagers need age-specific BMI percentiles, not the adult categories shown here."]}, {"title": "What to do with your result", "paragraphs": ["Treat a result outside the healthy range as a prompt for a fuller check, not a diagnosis. Waist circumference, blood pressure, blood sugar and a conversation with a clinician give the context BMI lacks. If you are working toward a healthier range, small sustained changes beat dramatic short diets: the maths above shows why, since losing even 3 to 4 kilograms moves a typical adult's BMI by about a point. Recheck monthly rather than daily, because normal water fluctuations move weight, and therefore BMI, by a point or more within a single week."]}]}
      examples={{"title": "Worked examples", "items": [{"label": "70 kg at 1.75 m", "text": "70 divided by (1.75 x 1.75) gives a BMI of about 22.9, comfortably inside the healthy 18.5 to 24.9 range."}, {"label": "95 kg at 1.70 m", "text": "95 divided by (1.70 x 1.70) gives a BMI of about 32.9, in the obese category, which is a signal to discuss weight and related health markers with a doctor."}]}}
      faq={[{"q": "What is a healthy BMI for adults?", "a": "For most adults, 18.5 to 24.9 is classed as the healthy range. Some ethnic groups are advised to treat 23 as the start of the increased-risk range, so check guidance for your population."}, {"q": "Is BMI accurate for athletes and bodybuilders?", "a": "Often not. Muscle weighs more than fat by volume, so very muscular people can score as overweight despite low body fat. Waist measurement and body composition tests give a fairer picture."}, {"q": "Should children use this calculator?", "a": "Children and teens should be assessed with BMI-for-age percentiles that account for growth, not adult cut-offs. A pediatrician or school health service can interpret those charts."}, {"q": "How quickly can BMI change?", "a": "For a person 1.70 m tall, each kilogram changes BMI by roughly 0.35 points. Sustainable fat loss of 0.25 to 0.5 kg a week moves BMI gradually and safely."}]}
    />
  );
}