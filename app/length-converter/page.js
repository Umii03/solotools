import UnitConverterPage from "../components/UnitConverterPage";

export const metadata = {
  title: "Length Converter",
  description: "Convert meters, kilometers, centimeters, millimeters, inches, feet, yards, and miles.",
  alternates: {
    canonical: "/length-converter/",
  },
  openGraph: {
    title: "Length Converter | SoloTools",
    description: "Convert meters, kilometers, centimeters, millimeters, inches, feet, yards, and miles.",
    url: "https://solotools-1ou.pages.dev/length-converter/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <UnitConverterPage
      title={"Length Converter"}
      description={"Convert meters, kilometers, centimeters, millimeters, inches, feet, yards, and miles."}
      canonicalPath={"/length-converter/"}
      mode={"length"}
      howToTitle="How to convert length measurements"
      howTo={["Enter the value you have, in the box above, and select its unit: metres, kilometres, centimetres, millimetres, inches, feet, yards or miles.", "Select the unit you want to convert into. The result is calculated instantly as you type.", "For a reverse conversion, swap the two units and enter the result to confirm you return to your starting value.", "Round sensibly for the job: construction and engineering need millimetre precision, while travel distances rarely need more than one decimal place."]}
      sections={[{"title": "Metric and imperial: two systems, one conversion", "paragraphs": ["Most of the world measures length in the metric system, built on the metre and scaled by powers of ten: 10 millimetres in a centimetre, 100 centimetres in a metre, 1,000 metres in a kilometre. The United States and a few everyday contexts elsewhere still use imperial units, whose relationships are historical rather than decimal: 12 inches in a foot, 3 feet in a yard, 1,760 yards in a mile. Since 1959 the two systems have been tied together by one exact definition: one inch is precisely 2.54 centimetres. Every conversion on this page follows from that anchor, which is why the results match any standards-based converter.", "Mixed measurements cause most real-world confusion. A person's height given as 5 feet 9 inches must be converted in two parts (69 inches total) before it becomes 175.3 centimetres, and a room described as 12 by 10 feet has different dimensions again once you need its area in square metres. Convert each dimension separately, then multiply for area."]}, {"title": "Choosing the right unit for the job", "paragraphs": ["Good measurements use a unit that keeps the number readable: millimetres for product dimensions and manufacturing, centimetres for furniture and body measurements, metres for rooms and buildings, kilometres for travel. In imperial contexts, inches suit small objects, feet suit rooms and heights, and miles suit road distances. If a converted value comes out as 0.000 or in the millions, the unit choice is wrong rather than the maths; step one unit up or down and the figure becomes usable. Product listings for international marketplaces are the classic trap: buyers in metric countries skim past inch-only dimensions, so converting before you publish genuinely affects sales."]}]}
      examples={{"title": "Common length conversions", "table": {"columns": ["Original", "Converted", "Typical use"], "rows": [["1 inch", "2.54 cm", "Screen sizes, paper, hardware"], ["1 foot", "30.48 cm", "Room dimensions, lumber"], ["1 yard", "0.9144 m", "Fabric, gardens, sports fields"], ["1 mile", "1.609 km", "Road distances, running routes"], ["1 metre", "39.37 inches", "Furniture, height, building plans"], ["5 ft 9 in", "175.3 cm", "Personal height"]]}, "items": [{"label": "A 65-inch television", "text": "The 65 inches describe the screen diagonal, which is 165.1 cm. The actual width of the TV is smaller, about 144 cm, because the diagonal is the longest measurement of the rectangle."}]}}
      faq={[{"q": "How many centimetres are in an inch?", "a": "Exactly 2.54, by international agreement since 1959. Every metric-imperial length conversion is derived from this definition."}, {"q": "How do I convert feet and inches to centimetres?", "a": "Convert the whole measurement to inches first (feet times 12, plus the inches), then multiply by 2.54. Five feet nine inches is 69 inches, which is 175.26 cm."}, {"q": "Why do screens and tyres use inches worldwide?", "a": "Historical manufacturing standards. Display panels and tyre rim diameters were standardised in inches early and the convention stuck, even in fully metric countries."}, {"q": "How many metres are in a mile?", "a": "1,609.344 metres exactly, which is 1.609 kilometres. A quick mental estimate is to multiply miles by 1.6."}]}
    />
  );
}
