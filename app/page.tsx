import Link from "next/link";
import { FileText, ExternalLink, Github } from "lucide-react";
import { FaSquareXTwitter } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { IoLogoLinkedin } from "react-icons/io5";
import { SiGooglescholar } from "react-icons/si";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import profile from "../data/profile.json";
import Publication from "../data/publication.json";
import News from "../data/news.json";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <Link href="/" className="text-lg font-semibold [color:var(--main-dark-color)]">
            {profile.name}
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm [color:var(--secondary)]">
            <a href="#education" className="hover:[color:var(--main-dark-color)]">Education</a>
            <a href="#publications" className="hover:[color:var(--main-dark-color)]">Publications</a>
            <a href="#playground" className="hover:[color:var(--main-dark-color)]">Playground</a>
            {profile.cv && (
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="hover:[color:var(--main-dark-color)]">CV</a>
            )}
          </nav>
        </div>
        <div className="h-px w-full bg-gray-200 mt-2"></div>
      </header>
      {/* Top Section: Profile + Intro */}
      <div className="flex flex-col md:flex-row max-w-4xl mx-auto gap-12 mb-16">
        {/* Profile Section */}
        <div className="flex flex-col items-center md:items-start md:w-1/3">
          <img
            src="/img/profile.jpeg"
            alt="Yumin Song"
            className="w-48 h-48 rounded-full object-cover mb-4 border border-gray-300 shadow-sm"
          />
          <h2 className="text-base font-medium mb-1 [color:var(--primary)]">{profile.position}</h2>
          <p className="text-sm [color:var(--secondary)] mb-3">{profile.affiliation}</p>

          <div className="flex items-start space-x-3">
            <Link href={`mailto:${profile.socials.mail}`} aria-label="Email">
            <IoMdMail className="h-5 w-5 [color:var(--secondary)] hover:[color:var(--main-color)]" />
            </Link>
            <Link href={profile.socials.linkedin} aria-label="LinkedIn">
              <IoLogoLinkedin className="h-5 w-5 [color:var(--secondary)] hover:[color:var(--main-color)]" />
            </Link>
            <Link href={profile.socials.twitter} aria-label="Twitter">
              <FaSquareXTwitter className="h-5 w-5 [color:var(--secondary)] hover:[color:var(--main-color)]" />
            </Link>
            <Link href={profile.socials.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar">
              <SiGooglescholar className="h-5 w-5 [color:var(--secondary)] hover:[color:var(--main-color)]" />
            </Link>
          </div>
        </div>

        {/* Intro Section */}
        <div className="md:w-2/3">
          <h1 className="text-4xl font-bold mb-4 [color:var(--primary)]">{profile.name}</h1>
            <div className="mb-4 [color:var(--primary)] hover:prose-a:underline hover:prose-a:[color:var(--main-dark-color)]">
            <ReactMarkdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]}>
              {profile.bio}
            </ReactMarkdown>
            </div>
          {/* Research Interests */}
          <h2 className="text-xl font-bold mt-8 mb-2 [color:var(--primary)]">Research Interests</h2>
          <p className="[color:var(--primary)]">{profile.researchInterests}</p>
        </div>
      </div>

      {/* News Section */}
      <section id="news" className="max-w-4xl mx-auto mb-16 scroll-mt-8">
        <h2 className="text-3xl font-bold mb-6">News</h2>
        <ul className="space-y-2">
          {News.map((item, i) => (
            <li key={i} className="flex gap-4 text-sm">
              <span className="w-20 shrink-0 [color:var(--Gray3)]">{item.date}</span>
              <span
                className="news-text [color:var(--primary)]"
                dangerouslySetInnerHTML={{ __html: item.text }}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Education Section */}
      <section id="education" className="max-w-4xl mx-auto mb-16 scroll-mt-8">
        <h2 className="text-3xl font-bold mb-6">Education</h2>
        <ul className="space-y-4">
          {profile.education.map((edu) => (
            <li key={`${edu.school}-${edu.degree}`} className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <div>
                <p className="font-medium [color:var(--primary)]">
                  {edu.school}
                  <span className="font-normal text-sm [color:var(--Gray3)]"> · {edu.location}</span>
                </p>
                <p className="text-sm [color:var(--secondary)]">{edu.degree}</p>
                {edu.details.map((line) => (
                  <p key={line} className="text-sm [color:var(--secondary)]">{line}</p>
                ))}
              </div>
              {edu.period && <p className="text-sm [color:var(--Gray3)] shrink-0">{edu.period}</p>}
            </li>
          ))}
        </ul>
      </section>

      {/* Publications Section */}
      <section id="publications" className="max-w-4xl mx-auto scroll-mt-8">
        <h2 className="text-3xl font-bold mb-6">Publications</h2>
        <p className="text-sm text-gray-500 mb-2">
          {Publication.length} publications
        </p>
        {Publication.map((pub, i) => (
          <div key={i} className="flex gap-4 mb-8">
            <div className="pub-teaser">
              {pub.teaser ? (
                <img
                  src={pub.teaser}
                  alt={pub.title}
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="pub-teaser-placeholder" aria-hidden="true">
                  {pub.series ?? pub.year}
                </div>
              )}
            </div>
            <div>
              {pub.series && <span className="venue-label">{pub.series}</span>}
              {pub.url ? (
                <h3 className="font-medium mb-1">
                  <Link href={pub.url} target="_blank" rel="noopener noreferrer" className="[color:var(--primary)] hover:underline hover:[color:var(--main-dark-color)]">
                    {pub.title}
                  </Link>
                </h3>
              ) : (
                <h3 className="font-medium mb-1">{pub.title}</h3>
              )}
                <div className="prose prose-blueStrong prose-sm text-sm mb-1 max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                    {pub.authors}
                  </ReactMarkdown>
                </div>
              <p className="text-sm mb-2 [color:var(--Gray3)]">{pub.venue}</p>
              <div className="flex flex-wrap gap-2">
                {pub.pdf && (
                  <Link className="button" href={pub.pdf}>
                    <FileText className="h-4 w-4 mr-1" /> PDF
                  </Link>
                )}
                {pub.demo && (
                  <Link className="button" href={pub.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" /> Demo
                  </Link>
                )}
                {pub.code && (
                  <Link className="button" href={pub.code} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-1" /> Code
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section id="playground" className="max-w-4xl mx-auto mb-16 mt-16 scroll-mt-8">
        <h2 className="text-3xl font-bold mb-6">Playground</h2>
        <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
          <a href="/playground/hcil/" className="sm:w-2/5 shrink-0" aria-label="Play HCIL Lab">
            <img
              src="/img/hcil-lab.webp"
              alt="A researcher waving from a desk in the 3D lab"
              width={1200}
              height={720}
              loading="lazy"
              className="w-full rounded"
            />
          </a>
          <div>
            <h3 className="text-xl font-semibold mb-2">
              <a href="/playground/hcil/" className="hover:underline">HCIL Lab</a>
            </h3>
            <p className="text-sm leading-relaxed mb-4 [color:var(--secondary)]">
              I turned a phone video of our lab into a first-person game. Meet the fictional
              lab crew, try a pull-up, or find out what happens if you jump out the window.
            </p>
            <div className="flex gap-5 text-sm font-medium [color:var(--main-dark-color)]">
              <a href="/playground/hcil/?lang=en" className="hover:underline">Play in English</a>
              <a href="/playground/hcil/?lang=ko" lang="ko" className="hover:underline">한국어로 플레이</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
