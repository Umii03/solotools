import ColorTimeToolPage from "../components/ColorTimeToolPage";

export const metadata = {
  title: "Pomodoro Timer",
  description: "Use focus, short-break, and long-break Pomodoro timers.",
  alternates: {
    canonical: "/pomodoro-timer/",
  },
  openGraph: {
    title: "Pomodoro Timer | SoloTools",
    description: "Use focus, short-break, and long-break Pomodoro timers.",
    url: "https://solotools-1ou.pages.dev/pomodoro-timer/",
    type: "website",
  },
};

export default function ToolPage() {
  return (
    <ColorTimeToolPage
      title={"Pomodoro Timer"}
      description={"Use focus, short-break, and long-break Pomodoro timers."}
      canonicalPath={"/pomodoro-timer/"}
      categoryName={"Time Tools"}
      categoryHref={"/time-tools/"}
      mode={"pomodoro"}
      howToTitle="How to run a Pomodoro session"
      howTo={["Pick one task before you start, and write it down. A Pomodoro works on a single job, not a vague intention to do some work.", "Start the focus timer, set to 25 minutes by default, and work only on that task until it rings. Park stray thoughts on paper instead of acting on them.", "Take the 5-minute short break away from the screen. After four focus sessions, take the longer break of 15 to 30 minutes.", "Repeat for the day, counting completed sessions. Four to six solid Pomodoros is a genuinely productive day for most knowledge work."]}
      sections={[{"title": "Why 25 minutes works", "paragraphs": ["The Pomodoro Technique, created by Francesco Cirillo in the late 1980s, turns time into a commitment small enough to start. Twenty-five minutes is short enough that beginning feels painless even on a dreaded task, yet long enough to reach real concentration, which studies of attention suggest takes several minutes to build after each interruption. The timer also externalises discipline: the decision to keep working is made once, at the start, and the ring, not your willpower, decides when to stop. Breaks are part of the mechanism rather than a reward, because the brain consolidates and resets during rest, and a person who skips breaks usually feels it as a collapse in the fourth or fifth session.", "The technique's hidden benefit is measurement. Counting completed Pomodoros tells you what a task actually costs: the report you estimated at an hour that took five sessions is data you can plan with next time, and most people discover their estimates were optimistic by half."]}, {"title": "Making it survive real work", "paragraphs": ["Interruptions come in two kinds. Internal ones, the sudden urge to check messages or research something unrelated, are handled by noting the thought on paper and returning to it in the break. External ones, colleagues and calls, need a polite shield: telling people \"I will be free at the next break in 15 minutes\" works surprisingly often, because it offers a definite time rather than a rejection. Not every job fits the rhythm: meetings, pair work and creative wandering have their own tempo, and a task that needs ninety unbroken minutes for setup, like complex debugging, may deserve double-length sessions. Adapt the length, keep the principles: one task, timed, protected, with real breaks."]}]}
      examples={{"title": "A morning built on Pomodoros", "items": [{"label": "Writing a report draft", "text": "Sessions one and two produce the outline and first sections, the long break comes after session four, and the morning ends with five completed Pomodoros and a full rough draft, about two and a half hours of true focus."}, {"label": "Inbox and admin batch", "text": "Small tasks group well into shared sessions: one Pomodoro clears email, one processes invoices. Grouping stops admin fragments from puncturing the whole day."}]}}
      faq={[{"q": "Can I change the 25-minute length?", "a": "Yes. The classic split is 25 and 5, but 50 and 10 suits deep tasks for many people. Keep the ratio and the single-task rule; those matter more than the exact minutes."}, {"q": "What if a task ends before the timer?", "a": "Use the remaining minutes to review, improve or document what you just did rather than starting something new. Overlearning and checking are legitimate parts of the session."}, {"q": "What counts as a break?", "a": "Something genuinely restful and away from the work screen: standing, walking, water, looking into the distance. Scrolling feeds feels like rest but keeps the same attention systems busy."}, {"q": "How many Pomodoros should I aim for in a day?", "a": "For most people, six to eight completed focus sessions is a strong day. Track your real number for a week before setting targets; sustainable beats heroic."}]}
    />
  );
}
