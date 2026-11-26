export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:justify-between">
        <p>SoloTools - free practical online tools.</p>

        <div className="flex flex-wrap gap-4">
          <a href="/about/">About</a>

          <a href="/contact/">Contact</a>

          <a href="/privacy-policy/">Privacy</a>

          <a href="/terms/">Terms</a>
        </div>
      </div>
    </footer>
  );
}
