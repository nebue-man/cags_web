import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteMenu } from "@/components/site-menu";
import { courses } from "@/lib/sample-data/courses";

export const metadata: Metadata = {
  title: { absolute: "CAGS · Ceylon Academy of Gemmological Science" },
  description:
    "Hands-on gemmology courses in Malabe, Sri Lanka, taught by industry professionals — from your first loupe to trading with confidence.",
};

/*
 * Public site (cags.lk style), kept local to this page.
 * Seven bands on alternating grounds: hero, about, courses, the lab,
 * graduates, blog and FAQs, contact. Each answers one question, kept short
 * so a phone reaches the contact form in a few swipes.
 */
const wrap = "mx-auto w-full max-w-[1264px] px-5 sm:px-8";
const band = "py-[68px] lg:py-[112px]";
const h2 = "m-0 font-display text-[30px] font-semibold leading-tight text-site-navy sm:text-[38px] lg:text-[42px]";
const h3 = "m-0 font-display text-xl font-semibold leading-snug text-site-navy";
const muted = "text-[#5B6B80]";
const body = "m-0 text-base leading-[1.75] text-[#3A4A5E]";
const photo = "flex items-center justify-center bg-[#E9EEF5] text-center text-[13px] text-[#5B6B80]";
const photoDark = "flex items-center justify-center bg-[#1B2C44] text-center text-[13px] text-[#9FB1C9]";
const btn =
  "flex h-[52px] items-center justify-center gap-2.5 rounded-full px-7 font-semibold transition-colors duration-200";
const WHATSAPP = "https://wa.me/94777572970";

const stats = [
  ["1,500+", "Graduates"],
  ["10,000+", "Gem specimens"],
  ["10+", "Lecturers"],
  ["500+", "Online students"],
];

const outcomes: Array<{ title: string; body: string; icon: ReactNode }> = [
  { title: "Spot the real thing", body: "Tell natural, synthetic and treated stones apart with lab instruments.", icon: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></> },
  { title: "Read the market", body: "Understand pricing and how gems are bought and sold worldwide.", icon: <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /> },
  { title: "Earn from your skill", body: "Turn what you learn into trading, testing or jewellery work.", icon: <path d="M12 3v18M7 8h7a3 3 0 0 1 0 6H8" /> },
  { title: "Get certified", body: "Finish with a CAGS certificate, downloadable from your Hub.", icon: <><circle cx="12" cy="9" r="5" /><path d="M9 13l-2 8 5-3 5 3-2-8" /></> },
];

const facilities = [
  ["Lapidary lab photo", "Lapidary workshop", "Cut and polish on professional wheels."],
  ["Reference collection photo", "10,000+ reference specimens", "Learn on real stones, not pictures."],
  ["Practical class photo", "Hands-on practicals", "Book your lab sessions online in the Hub."],
];

const posts = ["[Latest blog post title]", "[Second blog post title]", "[Third blog post title]"];

const faqs = [
  ["Do I need any experience?", "No. Courses start from the basics and suit beginners and professionals."],
  ["Is it theory or hands-on?", "Both — theory classes plus practical lab sessions."],
  ["Can I pay in installments?", "Yes, for selected courses — pay an advance and the rest monthly in the Hub."],
  ["Will I get a certificate?", "Yes. It appears in your CAGS Hub when you finish the course."],
];

const nav: ReadonlyArray<readonly [string, string]> = [
  ["#top", "Home"],
  ["#about", "About"],
  ["#courses", "Courses"],
  ["#facilities", "Facilities"],
  ["#contact", "Contact"],
];

export default function HomePage() {
  return (
    <div id="top" className="bg-white font-body text-site-ink [&_a]:no-underline">
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Lab />
        <Graduates />
        <BlogAndFaqs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function GemMark({ stroke }: { stroke: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3h12l4 6-10 12L2 9z" />
      <path d="M2 9h20M12 21L8 9l4-6 4 6z" />
    </svg>
  );
}

function PlayIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4v16l13-8z" fill="#172E4A" />
    </svg>
  );
}

function Header() {
  return (
    <header data-site-header className="sticky top-0 z-40 border-b border-[#E6EAF0] bg-white">
      <div className={`${wrap} flex h-[72px] items-center gap-2 sm:h-[84px] sm:gap-3`}>
        <a href="#top" className="mr-auto flex items-center gap-3 text-site-navy hover:text-site-navy">
          <span className="flex size-11 items-center justify-center rounded-lg bg-site-navy">
            <GemMark stroke="#FFFFFF" />
          </span>
          <span className="flex flex-col leading-[1.15]">
            <span className="font-display text-[22px] font-bold">CAGS</span>
            <span className="hidden text-xs text-[#5B6B80] sm:block">Ceylon Academy of Gemmological Science</span>
          </span>
        </a>
        <nav aria-label="Main" className="mr-4 hidden gap-8 text-base font-medium lg:flex">
          {nav.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              aria-current={i === 0 ? "page" : undefined}
              className={`text-site-navy transition-colors hover:text-site-accent-dark ${i === 0 ? "border-b-2 border-site-accent pb-1" : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <Link
          href="/login"
          className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-site-navy px-4 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0F1A2B] hover:text-white sm:h-[46px] sm:px-6"
        >
          CAGS Hub
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden sm:block">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <SiteMenu links={nav} />
      </div>
    </header>
  );
}

/* What CAGS is and where to go next, with the proof (stats) in the same block. */
function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-site-ink text-white">
      <div className={`${wrap} grid items-end gap-10 pt-14 pb-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-20`}>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <h1 id="hero-title" className="site-rise m-0 max-w-[640px] font-display text-[34px] leading-[1.1] font-semibold sm:text-[48px] lg:text-[52px] xl:text-[60px]">
            Gemmology courses in a working gem lab
          </h1>
          <p className="site-rise site-rise-2 m-0 max-w-[540px] text-base leading-[1.7] text-[#C9D4E3] sm:text-lg">
            Taught by industry professionals in Malabe, Sri Lanka — from your first loupe to trading with confidence.
          </p>
          <div className="site-rise site-rise-3 flex flex-wrap gap-3">
            <a href="#courses" className={`${btn} bg-white text-site-navy hover:bg-[#E6EEF8] hover:text-site-navy`}>
              Explore courses
            </a>
            <a href="#facilities" className={`${btn} border border-white/50 pr-6 pl-3 text-white hover:border-white hover:text-white`}>
              <span className="flex size-7 items-center justify-center rounded-full bg-white">
                <PlayIcon />
              </span>
              Watch the academy
            </a>
          </div>
          <dl className="site-rise site-rise-4 m-0 mt-4 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse gap-0.5">
                <dt className="text-sm text-[#B9C6D8]">{l}</dt>
                <dd className="m-0 font-display text-[30px] leading-none font-semibold sm:text-[34px]">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Placeholder for the muted, looping hero video. */}
        <div
          role="img"
          aria-label="Hero video placeholder: slow close-ups of sapphires under a loupe"
          className={`${photoDark} site-rise site-rise-2 aspect-video rounded-[14px] p-6 lg:col-span-5 lg:aspect-[4/5]`}
        >
          Hero video · sapphires under a loupe (muted, looping)
        </div>
      </div>
    </section>
  );
}

/* Who teaches, and what a student walks away with. */
function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={band}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <figure className="m-0 hidden flex-col gap-3 lg:col-span-5 lg:flex">
          <div className={`${photo} aspect-[4/5] rounded-[14px]`}>Founder photo · speaking at the academy</div>
          <figcaption className={`text-sm ${muted}`}>20+ years in the gem trade</figcaption>
        </figure>
        <div className="site-reveal flex flex-col gap-5 lg:col-span-7 lg:pt-4">
          <h2 id="about-title" className={`${h2} mb-5`}>
            Taught by someone who trades gems for a living
          </h2>
          <div className="flex items-center gap-4">
            <span className={`${photo} size-20 shrink-0 rounded-full text-[11px] lg:hidden`}>Founder photo</span>
            <div>
              <div className="text-lg font-semibold">Mr. Umesh Wariyapperuma</div>
              <div className={`mt-0.5 text-sm ${muted}`}>
                FGG · FEEG · FGA · MBA<span className="lg:hidden"> · 20+ years in the gem trade</span>
              </div>
            </div>
          </div>
          <p className={body}>
            Qualified in Sri Lanka, Germany and across Europe, he has tested, traded and taught gemstones for two decades.
          </p>
          <h3 className={`${h3} mt-4`}>What you walk away with</h3>
          <ul data-list className="m-0 grid list-none gap-x-8 gap-y-5 p-0 sm:grid-cols-2">
            {outcomes.map((o) => (
              <li key={o.title} className="flex gap-3.5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
                  {o.icon}
                </svg>
                <div>
                  <div className="font-semibold">{o.title}</div>
                  <p className={`m-0 mt-1 text-[15px] leading-[1.6] ${muted}`}>{o.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* The catalogue as an index: one row per course, details on demand. */
function Courses() {
  return (
    <section id="courses" aria-labelledby="courses-title" className={`${band} bg-[#F4F7FB]`}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <div className="site-reveal flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 id="courses-title" className={h2}>
            Choose your course
          </h2>
          <p className={`m-0 max-w-[460px] text-base leading-[1.65] ${muted}`}>
            One student ID for every course. Enroll and pay in the CAGS Hub.
          </p>
        </div>
        <ul data-list className="m-0 flex list-none flex-col gap-2.5 p-0">
          {courses.map((c) => (
            <li key={c.slug}>
              <details className="group rounded-[14px] bg-white transition-shadow duration-200 open:shadow-[0_12px_32px_rgba(15,26,43,0.08)] hover:shadow-[0_8px_24px_rgba(15,26,43,0.06)]">
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto] md:px-7 md:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col gap-1">
                    <h3 className={h3}>{c.name}</h3>
                    {c.popular && <span className="text-[13px] font-semibold text-site-accent-dark">Most popular</span>}
                  </span>
                  <span className={`order-3 col-span-2 text-sm md:order-none md:col-span-1 ${muted}`}>
                    {c.length} · {c.mode}
                  </span>
                  <span className={`order-4 col-span-2 text-sm md:order-none md:col-span-1 ${muted}`}>
                    Next intake <b className="font-semibold text-site-ink">{c.nextIntake}</b>
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#EEF3F9] text-site-accent-dark transition-colors group-hover:bg-[#E2EBF6]">
                    <span className="sr-only">Course details</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="transition-transform duration-200 group-open:rotate-45">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="grid gap-5 px-5 pb-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,2fr)] md:px-7">
                  <p className="m-0 text-[15px] leading-[1.7] text-[#3A4A5E]">{c.summary}</p>
                  <div className="flex flex-col gap-4 md:items-start">
                    <div className="text-[15px] leading-[1.7]">
                      {c.hours}
                      {c.hasPracticalTopics && <> · 12 practical sessions booked online</>}
                      <br />
                      <b>Fee:</b> LKR [Fee] · installments available
                    </div>
                    <Link href="/login" className={`${btn} h-12 bg-site-navy text-[15px] text-white hover:bg-[#0F1A2B] hover:text-white`}>
                      Enroll via CAGS Hub
                    </Link>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The academy on film and the rooms students work in. */
function Lab() {
  return (
    <section id="facilities" aria-labelledby="lab-title" className={`${band} bg-site-ink text-white`}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <div className="site-reveal flex flex-wrap items-end justify-between gap-x-4 gap-y-5">
          <h2 id="lab-title" className={`${h2} text-white`}>
            A working gem lab, not a classroom
          </h2>
          <a href="#" className="inline-flex min-h-11 items-center font-semibold text-white hover:text-[#9CD0FF]">
            More on YouTube
          </a>
        </div>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className={`${photoDark} relative aspect-video rounded-[14px]`}>
              <button
                type="button"
                aria-label="Play academy tour video"
                className="flex size-[76px] cursor-pointer items-center justify-center rounded-full border-none bg-white transition-transform duration-200 hover:scale-105"
              >
                <PlayIcon size={28} />
              </button>
              <div className="absolute bottom-4 left-5 text-left">
                <div className="font-semibold text-white">A day at CAGS · academy tour</div>
                <div className="text-[13px]">[video length]</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                ["Lapidary in action", "Play lapidary video"],
                ["Student story", "Play student story video"],
              ].map(([label, aria]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={aria}
                  className="flex h-[52px] cursor-pointer items-center gap-2.5 rounded-full border border-white/50 bg-transparent pr-6 pl-3 font-semibold text-white transition-colors hover:border-white"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-white">
                    <PlayIcon />
                  </span>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <ul className="m-0 flex list-none flex-col gap-6 p-0 lg:col-span-5">
            {facilities.map(([img, title, text]) => (
              <li key={title} className="flex items-center gap-5">
                <span className={`${photoDark} aspect-[4/3] w-28 shrink-0 rounded-[10px] px-2 text-[11px] sm:w-36`}>{img}</span>
                <div>
                  <h3 className={`${h3} text-white`}>{title}</h3>
                  <p className="m-0 mt-1 text-[15px] leading-[1.6] text-[#B9C6D8]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Graduates in their own words: a swipe row on phones, three columns above. */
function Graduates() {
  return (
    <section aria-labelledby="graduates-title" className={band}>
      <div className={`${wrap} flex flex-col gap-10`}>
        <h2 id="graduates-title" className={`${h2} site-reveal`}>
          Heard from our graduates
        </h2>
        <div
          role="region"
          aria-label="Graduate quotes"
          tabIndex={0}
          className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0"
        >
          {[1, 2, 3].map((n) => (
            <figure key={n} className="m-0 flex w-[82%] shrink-0 flex-col gap-5 rounded-[14px] bg-[#F4F7FB] p-6 md:w-auto">
              <blockquote className="m-0 font-display text-lg leading-[1.6] text-site-navy">
                &ldquo;[Testimonial in the student&apos;s own words]&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span className={`${photo} size-11 rounded-full bg-white text-[10px]`}>Photo</span>
                <span className="text-sm">
                  <b>[Student name]</b>
                  <br />
                  <span className={muted}>[Role · course]</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogAndFaqs() {
  return (
    <section aria-label="Blog and questions" className={`${band} bg-[#F4F7FB]`}>
      <div className={`${wrap} grid gap-14 lg:grid-cols-2 lg:gap-16`}>
        <div className="flex flex-col gap-10">
          <h2 className={`${h2} site-reveal`}>From the blog</h2>
          <ul className="m-0 flex list-none flex-col gap-5 p-0">
            {posts.map((p) => (
              <li key={p}>
                <a href="#" className="group flex items-center gap-4 text-site-ink hover:text-site-ink">
                  <span className={`${photo} hidden aspect-[4/3] w-28 shrink-0 rounded-[10px] bg-white text-xs sm:flex`}>Post image</span>
                  <span className="flex flex-col gap-1">
                    <span className={`text-[13px] ${muted}`}>[Date]</span>
                    <span className="font-display text-lg leading-snug font-semibold text-site-navy transition-colors group-hover:text-site-accent-dark">
                      {p}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <h2 id="faqs" className={`${h2} site-reveal`}>
            Good to know
          </h2>
          <div className="flex flex-col gap-2.5">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-[14px] bg-white">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className={`m-0 px-5 pb-5 text-[15px] leading-[1.7] ${muted}`}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* The close: one action, how to reach the office, and a message form. */
function Contact() {
  const field = "h-12 w-full rounded-[10px] border border-[#8A9BB0] bg-white px-3.5 text-[15px] font-normal text-site-ink";
  const label = "flex flex-col gap-1.5 text-sm font-semibold text-site-ink";
  const factLabel = "text-sm text-[#9FB1C9]";
  return (
    <section id="contact" aria-labelledby="contact-title" className={`${band} bg-site-navy text-white`}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-14`}>
        <div className="flex flex-col gap-6 lg:col-span-6">
          <h2 id="contact-title" className={`${h2} site-reveal mb-4 text-white`}>
            Ready to begin?
          </h2>
          <p className="m-0 max-w-[480px] text-base leading-[1.7] text-[#C9D4E3]">
            Register once and get your student ID by email. Then enroll and pay in the CAGS Hub.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/register" className={`${btn} bg-white text-site-navy hover:bg-[#E6EEF8] hover:text-site-navy`}>
              Register now
            </Link>
            <a href={WHATSAPP} className={`${btn} border border-white/50 text-white hover:border-white hover:text-white`}>
              Chat on WhatsApp
            </a>
          </div>
          <dl className="m-0 mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className={factLabel}>Address</dt>
              <dd className="m-0 mt-1 text-[15px] leading-relaxed">No 867/9, Kaduwela Road, Malabe, Sri Lanka</dd>
            </div>
            <div>
              <dt className={factLabel}>Phone and WhatsApp</dt>
              <dd className="m-0 text-[15px]">
                <a href={WHATSAPP} className="inline-flex min-h-11 items-center text-white hover:text-[#9CD0FF]">
                  +94 77 757 2970
                </a>
              </dd>
            </div>
            <div>
              <dt className={factLabel}>Email</dt>
              <dd className="m-0 mt-1 text-[15px]">[Email address]</dd>
            </div>
            <div>
              <dt className={factLabel}>Open</dt>
              <dd className="m-0 mt-1 text-[15px]">[Opening hours]</dd>
            </div>
          </dl>
          <div className={`${photoDark} aspect-[16/7] rounded-[14px]`}>Google Map · Malabe campus</div>
        </div>
        {/* Sample only: the email provider is not chosen yet, so this form sends nothing. */}
        <form className="flex flex-col gap-4 self-start rounded-[14px] bg-white p-6 text-site-ink sm:p-8 lg:col-span-6">
          <h3 className={h3}>Send us a message</h3>
          <label className={label}>
            Name
            <input type="text" name="name" autoComplete="name" className={field} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Phone
              <input type="tel" name="phone" autoComplete="tel" className={field} />
            </label>
            <label className={label}>
              Email
              <input type="email" name="email" autoComplete="email" className={field} />
            </label>
          </div>
          <label className={label}>
            Course
            <select name="course" className={`${field} px-3`}>
              <option>General question</option>
              {courses.map((c) => (
                <option key={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            Message
            <textarea name="message" rows={4} className="w-full resize-y rounded-[10px] border border-[#8A9BB0] px-3.5 py-3 text-[15px] font-normal" />
          </label>
          <button type="button" className={`${btn} cursor-pointer border-none bg-site-navy text-[15px] text-white hover:bg-[#0F1A2B]`}>
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  const link = "inline-flex min-h-11 items-center text-[#B9C6D8] transition-colors hover:text-white";
  return (
    <footer className="bg-site-ink pt-14 pb-7 text-sm text-[#B9C6D8]">
      <div className={`${wrap} grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <div className="flex items-center gap-2.5 font-display text-2xl font-bold text-white">
            <GemMark stroke="#FFFFFF" />
            CAGS
          </div>
          <p className="m-0 mt-3 max-w-[300px] leading-[1.7]">
            Sri Lanka&apos;s practical gemmology academy — identification, testing and professional gem trading.
          </p>
        </div>
        <nav aria-label="Explore" className="flex flex-col">
          <div className="mb-2 font-semibold text-white">Explore</div>
          <a href="#about" className={link}>About</a>
          <a href="#courses" className={link}>Courses</a>
          <a href="#facilities" className={link}>Facilities</a>
          <a href="#contact" className={link}>Contact</a>
        </nav>
        <nav aria-label="Students and staff" className="flex flex-col">
          <div className="mb-2 font-semibold text-white">Students &amp; staff</div>
          <Link href="/register" className={link}>Register</Link>
          <Link href="/login" className={link}>CAGS Hub login</Link>
          <Link href="/staff/login" className={link}>Staff login</Link>
          <a href="#faqs" className={link}>FAQs</a>
        </nav>
        <div className="flex flex-col">
          <div className="mb-2 font-semibold text-white">Visit us</div>
          <div className="leading-[1.7]">No 867/9, Kaduwela Road, Malabe, Sri Lanka</div>
          <a href={WHATSAPP} className={link}>
            WhatsApp +94 77 757 2970
          </a>
          <div className="mt-1 flex flex-wrap gap-x-4">
            {["LinkedIn", "Instagram", "Facebook", "YouTube"].map((s) => (
              <a key={s} href="#" className={`${link} text-white underline!`}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className={`${wrap} mt-10`}>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#243650] pt-5 text-[13px]">
          <span>© 2026 Ceylon Academy of Gemmological Science</span>
          <span className="flex flex-wrap gap-x-4">
            <a href="#" className={link}>Privacy policy</a>
            <a href="#" className={link}>Terms</a>
            <a href="#" className={link}>Refund policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
