import Link from "next/link";
import profile from "../../data/profile.json";

const cvHref = profile.cv && !/^(https?:)?\//.test(profile.cv) ? `/${profile.cv}` : profile.cv;

export default function SiteHeader() {
  return (
    <header className="mb-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <Link href="/" className="text-lg font-semibold [color:var(--main-dark-color)]">
          {profile.name}
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm [color:var(--secondary)]">
          <Link href="/#education" className="hover:[color:var(--main-dark-color)]">Education</Link>
          <Link href="/#publications" className="hover:[color:var(--main-dark-color)]">Publications</Link>
          {profile.cv && (
            <a href={cvHref} target="_blank" rel="noopener noreferrer" className="hover:[color:var(--main-dark-color)]">CV</a>
          )}
          <Link href="/playground/" className="hover:[color:var(--main-dark-color)]">Playground</Link>
        </nav>
      </div>
      <div className="h-px w-full bg-gray-200 mt-2"></div>
    </header>
  );
}
