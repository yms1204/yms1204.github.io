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
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          <a
            href="/playground/hcil/"
            className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 transition-shadow hover:shadow-md focus-visible:outline-offset-4"
          >
            <img
              src="/img/hcil-lab.webp"
              alt=""
              width={1200}
              height={720}
              loading="lazy"
              className="w-full aspect-[5/3] object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-balance leading-snug mb-1 group-hover:underline decoration-[var(--main-dark-color)] underline-offset-4">
                HCIL (Samsung Electronics SNU R&amp;D Center)
              </h3>
              <p className="text-sm leading-relaxed [color:var(--secondary)]">
                Explore our lab in 3D.
              </p>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
