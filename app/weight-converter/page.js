import UnitConverterPage from "../components/UnitConverterPage";

export const metadata = {
  title: "Weight Converter",
  description: "Convert kilograms, grams, milligrams, pounds, ounces, and stone.",
  alternates: {
    canonical: "/weight-converter/",
  },
  openGraph: {
    title: "Weight Converter | SoloTools",
    description: "Convert kilograms, grams, milligrams, pounds, ounces, and stone.",
    url: "https://solotools-1ou.pages.dev/weight-converter/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <UnitConverterPage
      title={"Weight Converter"}
      description={"Convert kilograms, grams, milligrams, pounds, ounces, and stone."}
      canonicalPath={"/weight-converter/"}
      mode={"weight"}
      howToTitle="How to convert weight measurements"
      howTo={["Enter the weight you have and choose its unit: kilograms, grams, pounds, ounces, stones or tonnes, depending on what the tool offers.", "Choose the unit you need the answer in, and the converted value appears instantly.", "For recipes and parcels, round to a sensible precision: a gram matters for ingredients, while a tenth of a kilogram is plenty for luggage.", "If the figure will be used for postage or trade, weigh the item packed, not empty, because packaging counts toward the charged weight."]}
      sections={[{"title": "Kilograms, pounds and the units in between", "paragraphs": ["The kilogram is the world's standard unit of mass, but everyday life in the United States runs on pounds and ounces, and the UK still weighs people in stones and pounds. The anchors are exact: one pound is 0.45359237 kilograms by definition, one ounce is a sixteenth of a pound (28.35 grams), and one stone is 14 pounds (6.35 kilograms). Cooking exposes the split most often, because a recipe written in cups and ounces must become grams for a metric kitchen scale, and small rounding errors in leavening ingredients genuinely change results, which is why bakers convert carefully and weigh rather than scoop.", "At the heavy end, the tonne (1,000 kilograms) handles vehicles, freight and materials. Shipping adds one more idea worth knowing: carriers charge by dimensional weight when a parcel is bulky but light, pricing the space it occupies rather than what the scale says, so a low converted weight does not always mean a low postage bill."]}, {"title": "Body weight, luggage and other everyday conversions", "paragraphs": ["Airline baggage allowances are published in kilograms almost everywhere, including by US carriers for international routes, so a suitcase weighed at home in pounds needs converting before you reach the airport: a 50 lb allowance is 22.7 kg, not 50 of anything metric. Gym equipment is split too, with plates marked in kilograms in most countries and pounds in American gyms, which is why a 20 kg barbell and a 45 lb barbell are the same standard bar wearing two labels. For body weight, stones remain common in the UK and Ireland: multiply stones by 14 and add the remaining pounds before converting the total if you need kilograms for a medical form."]}]}
      examples={{"title": "Common weight conversions", "table": {"columns": ["Original", "Converted", "Typical use"], "rows": [["1 kg", "2.205 lb", "Body weight, parcels"], ["1 lb", "453.6 g", "Cooking, gym plates"], ["1 oz", "28.35 g", "Recipes, precious metals"], ["1 stone", "6.35 kg", "UK body weight"], ["1 tonne", "2,204.6 lb", "Vehicles, freight"], ["50 lb", "22.68 kg", "Airline baggage allowance"]]}, "items": [{"label": "A 180 lb person on a medical form", "text": "180 multiplied by 0.4536 gives 81.6 kg. Medical dosing and BMI calculations need the kilogram figure, so converting accurately rather than guessing matters here."}]}}
      faq={[{"q": "How many pounds are in a kilogram?", "a": "About 2.2046. For a quick mental estimate, double the kilograms and add a tenth: 70 kg is roughly 154 lb."}, {"q": "Is a tonne the same as a ton?", "a": "Not quite. A metric tonne is 1,000 kg (2,204.6 lb). A US short ton is 2,000 lb (907 kg), and a UK long ton is 2,240 lb (1,016 kg). Check which one a document means."}, {"q": "How many grams are in an ounce?", "a": "28.3495 grams for the avoirdupois ounce used in cooking and parcels. Troy ounces, used for precious metals, are slightly heavier at 31.1035 grams."}, {"q": "Why does my luggage allowance look different in pounds?", "a": "Because the allowance was set in kilograms and converted, or the reverse. 23 kg is 50.7 lb, often displayed rounded as 50 lb, so the kilogram figure is the one to pack by."}]}
    />
  );
}
