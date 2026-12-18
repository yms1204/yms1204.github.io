import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Playground | Yumin Song",
};

export default function PlaygroundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <SiteHeader />
      <section className="max-w-4xl mx-auto mb-16">
        <h2 className="text-3xl font-bold mb-6">Playground</h2>
        <a
          href="/playground/hcil/"
          className="group flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 focus-visible:outline-offset-4"
        >
          <div className="sm:w-2/5 shrink-0">
            <img
              src="/img/hcil-lab.webp"
              alt=""
              width={1200}
              height={720}
              loading="lazy"
              className="w-full rounded"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-balance leading-snug mb-1 group-hover:underline decoration-[var(--main-dark-color)] underline-offset-4">
              HCIL (Samsung Electronics SNU R&amp;D Center)
            </h3>
            <p className="text-sm leading-relaxed [color:var(--secondary)]">
              Explore our lab in 3D.
            </p>
          </div>
        </a>
      </section>
    </div>
  );
}
