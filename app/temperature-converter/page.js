import UnitConverterPage from "../components/UnitConverterPage";

export const metadata = {
  title: "Temperature Converter",
  description: "Convert temperatures between Celsius, Fahrenheit, and Kelvin.",
  alternates: {
    canonical: "/temperature-converter/",
  },
  openGraph: {
    title: "Temperature Converter | SoloTools",
    description: "Convert temperatures between Celsius, Fahrenheit, and Kelvin.",
    url: "https://solotools-1ou.pages.dev/temperature-converter/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <UnitConverterPage
      title={"Temperature Converter"}
      description={"Convert temperatures between Celsius, Fahrenheit, and Kelvin."}
      canonicalPath={"/temperature-converter/"}
      mode={"temperature"}
      howToTitle="How to convert temperatures"
      howTo={["Enter the temperature value and select the scale it is in: Celsius, Fahrenheit or Kelvin.", "Select the scale you want to convert to, and the result appears instantly.", "Check the context before trusting a number: oven settings, body temperature and weather forecasts all have familiar ranges in each scale, listed below.", "For cooking, remember that gas marks and fan-oven settings differ again; convert the temperature first, then match it to your oven type."]}
      sections={[{"title": "Why the scales disagree", "paragraphs": ["Celsius sets 0 at water's freezing point and 100 at its boiling point, dividing the gap into a hundred steps. Fahrenheit was built on different reference points, putting freezing at 32 and boiling at 212, a gap of 180 degrees, which is why its degrees are smaller. Kelvin starts at absolute zero, the coldest possible temperature, and uses Celsius-sized steps, so converting between Celsius and Kelvin is a simple shift of 273.15 with no multiplication. The formulas follow from these definitions: Fahrenheit equals Celsius times 9/5 plus 32, and Celsius equals Fahrenheit minus 32, times 5/9.", "The scales cross at one famous point: minus 40 is identical in Celsius and Fahrenheit, a handy sanity check for any conversion. Everyday anchors help too: a comfortable room is about 21 C or 70 F, body temperature is 37 C or 98.6 F, and a hot oven for roasting is around 200 C or 400 F."]}, {"title": "Which scale, where", "paragraphs": ["Weather in the United States is reported in Fahrenheit, and in Celsius almost everywhere else, which is why travellers misjudge clothing so often: 30 degrees is a hot day in Celsius and a freezing one in Fahrenheit. Science and engineering use Kelvin for thermodynamics and Celsius for laboratory work, because formulas need an absolute scale. Cooking is the messiest area, with US recipes in Fahrenheit, most of the world in Celsius, and older British recipes in gas marks; converting before you preheat, rather than mid-recipe, prevents the classic undercooked result. Body temperature deserves care too: 38 C (100.4 F) is the usual fever threshold, and a mis-converted reading can cause real worry in either direction."]}]}
      examples={{"title": "Common temperature conversions", "table": {"columns": ["Original", "Converted", "Context"], "rows": [["0 C", "32 F", "Water freezes"], ["20 C", "68 F", "A mild room"], ["37 C", "98.6 F", "Normal body temperature"], ["38 C", "100.4 F", "Fever threshold"], ["100 C", "212 F", "Water boils"], ["180 C", "356 F", "Standard baking oven"], ["-40 C", "-40 F", "Where the scales meet"]]}, "items": [{"label": "A recipe calling for 350 F", "text": "350 minus 32, times 5/9, gives 176.7 C, so set a Celsius oven to about 175 to 180 C, or a fan oven roughly 20 degrees lower."}]}}
      faq={[{"q": "What is the formula for Celsius to Fahrenheit?", "a": "Multiply the Celsius value by 9, divide by 5, then add 32. For the reverse, subtract 32 first, then multiply by 5 and divide by 9."}, {"q": "At what temperature do Celsius and Fahrenheit match?", "a": "Minus 40. It is the only point where both scales show the same number, and a useful check that a conversion was done correctly."}, {"q": "How do I convert Celsius to Kelvin?", "a": "Add 273.15. Kelvin uses the same degree size as Celsius but starts at absolute zero, so 0 C is 273.15 K and water boils at 373.15 K."}, {"q": "What is a normal oven temperature in both scales?", "a": "A moderate oven is about 180 C or 350 F. Fan ovens usually run effectively hotter, so reduce the setting by roughly 20 C when a recipe was written for a conventional oven."}]}
    />
  );
}
