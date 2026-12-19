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

/* Public site palette (cags.lk style), kept local to this page. */
const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const eyebrow = "text-[13px] font-semibold tracking-[0.14em] text-site-accent-dark";
const h2 = "m-0 font-display text-[32px] font-semibold leading-tight text-site-navy sm:text-[40px] lg:text-[44px]";
const h3 = "m-0 font-display text-[22px] font-semibold leading-snug text-site-navy";
/** Auto-fit columns whose minimum shrinks to the screen, so a narrow phone never scrolls sideways. */
const cols = (min: number) => `grid grid-cols-[repeat(auto-fit,minmax(min(100%,${min}px),1fr))]`;
/** Section spacing: tighter on phones. */
const gapTop = "pt-16 sm:pt-[100px]";
const band = "mt-16 py-16 sm:mt-[100px] sm:py-24";
const btn = "flex h-[52px] items-center justify-center gap-2.5 rounded-full px-7 font-semibold";
const photo = "flex items-center justify-center bg-[#E9EEF5] text-[13px] text-[#5B6B80]";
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
      <Hero />

      <div className={`${wrap} relative -mt-14`}>
        <div className="grid grid-cols-2 gap-y-4 rounded-[10px] bg-site-navy px-3 py-[26px] text-white shadow-[0_24px_60px_rgba(15,26,43,0.25)] lg:grid-cols-4">
          {stats.map(([n, l]) => (
            <div key={l} className="p-1.5 text-center">
              <div className="font-display text-[30px] font-semibold sm:text-[40px]">{n}</div>
              <div className="text-sm text-[#B9C6D8]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <section id="about" className={`${wrap} flex flex-wrap items-center gap-14 pt-20 sm:pt-[110px]`}>
        <div className="relative flex-[1_1_min(100%,420px)]">
          <div className={`${photo} aspect-[5/4] w-full rounded-[10px] text-sm`}>Founder photo · speaking at the academy</div>
          <div className="absolute right-3 -bottom-6 rounded-[10px] sm:-right-4 bg-site-accent-dark px-[22px] py-[18px] text-white">
            <div className="font-display text-[34px] font-semibold">20+</div>
            <div className="text-[13px]">years in the gem trade</div>
          </div>
        </div>
        <div className="flex flex-[1_1_min(100%,420px)] flex-col gap-4">
          <div className={eyebrow}>ABOUT CAGS</div>
          <h2 className={h2}>Taught by someone who trades gems for a living</h2>
          <div>
            <div className="text-lg font-semibold">Mr. Umesh Wariyapperuma</div>
            <div className="mt-1 text-sm text-[#5B6B80]">FGG · FEEG · FGA · MBA</div>
          </div>
          <p className="m-0 text-base leading-[1.8] text-[#3A4A5E]">
            Qualified in Sri Lanka, Germany and across Europe, he has spent two decades testing, trading and teaching
            gemstones — and built CAGS to pass that practical knowledge on.
          </p>
          <p className="m-0 text-base leading-[1.8] text-[#3A4A5E]">
            The Ceylon Academy of Gemmological Science trains beginners and professionals at its Malabe campus and online,
            with a lab of real reference stones and lecturers who work in the trade.
          </p>
        </div>
      </section>

      <section id="courses" className={`${band} bg-[#F4F7FB]`}>
        <div className={`${wrap} flex flex-col gap-9`}>
          <div className="flex flex-col gap-2.5">
            <div className={eyebrow}>PROGRAMMES</div>
            <h2 className={h2}>Choose your course</h2>
            <p className="m-0 text-base text-[#5B6B80]">
              Open a card for details. You enroll and pay in the CAGS Hub with one student ID for every course.
            </p>
          </div>
          <div className={`${cols(320)} items-start gap-[22px]`}>
            {courses.map((c) => (
              <article key={c.slug} className="flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_10px_30px_rgba(15,26,43,0.06)]">
                <div className={`${photo} aspect-[16/10]`}>Course photo</div>
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={h3}>{c.name}</h3>
                    {c.popular && (
                      <span className="rounded-full bg-[#EAF4FF] px-[9px] py-1 text-[11px] font-semibold whitespace-nowrap text-site-accent-dark">
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="text-sm leading-[1.85] text-[#5B6B80]">
                    {[c.length, c.hours, c.mode].filter(Boolean).join(" · ")}
                    {c.hasPracticalTopics && (
                      <>
                        <br />+ 12 practical sessions booked online
                      </>
                    )}
                    <br />
                    Next intake <b className="text-site-ink">{c.nextIntake}</b>
                  </div>
                  <details className="group mt-auto border-t border-[#E6EAF0] pt-3">
                    <summary className="flex cursor-pointer list-none justify-between text-sm font-semibold text-site-accent-dark">
                      Course details <span aria-hidden="true" className="group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="flex flex-col gap-2.5 pt-2.5">
                      <p className="m-0 text-sm leading-[1.7] text-[#3A4A5E]">{c.summary}</p>
                      <div className="text-sm">
                        <b>Fee:</b> LKR [Fee] · installments available
                      </div>
                      <Link
                        href="/login"
                        className="flex h-[42px] items-center justify-center rounded-full bg-site-navy text-sm font-semibold text-white hover:text-white"
                      >
                        Enroll via CAGS Hub
                      </Link>
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-col gap-9 ${gapTop}`}>
        <div className="flex flex-col gap-2.5">
          <div className={eyebrow}>WHY CAGS</div>
          <h2 className={h2}>What you walk away with</h2>
        </div>
        <div className={`${cols(240)} gap-[22px]`}>
          {outcomes.map((o) => (
            <div key={o.title} className="flex flex-col gap-3 rounded-[10px] border border-[#E6EAF0] p-7">
              <span className="flex size-[52px] items-center justify-center rounded-[10px] bg-[#EAF4FF]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {o.icon}
                </svg>
              </span>
              <h3 className={h3}>{o.title}</h3>
              <p className="m-0 text-sm leading-[1.7] text-[#5B6B80]">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="watch" className={`${band} bg-site-ink text-white`}>
        <div className={`${wrap} flex flex-col gap-[34px]`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2.5">
              <div className={`${eyebrow} text-[#7CC0FF]`}>INSIDE THE LAB</div>
              <h2 className={`${h2} text-white`}>See how we teach</h2>
            </div>
            <a href="#" className="font-semibold text-white hover:text-white">
              More on YouTube →
            </a>
          </div>
          <div className="flex flex-wrap gap-[22px]">
            <VideoTile big label="A day at CAGS · academy tour" sub="[video length]" aria="Play academy tour video" className="flex-[2_1_min(100%,520px)]" />
            <div className="flex flex-[1_1_min(100%,300px)] flex-col gap-[22px]">
              <VideoTile label="Lapidary in action" aria="Play lapidary video" />
              <VideoTile label="Student story" aria="Play student story video" />
            </div>
          </div>
        </div>
      </section>

      <section id="facilities" className={`${wrap} flex flex-col gap-[30px] ${gapTop}`}>
        <div className="flex flex-col gap-2.5">
          <div className={eyebrow}>FACILITIES</div>
          <h2 className={h2}>A working gem lab, not a classroom</h2>
        </div>
        <div className={`${cols(260)} gap-[22px]`}>
          {facilities.map(([img, title, body]) => (
            <figure key={title} className="m-0 flex flex-col gap-3">
              <div className={`${photo} aspect-[4/3] rounded-[10px]`}>{img}</div>
              <figcaption>
                <h3 className={h3}>{title}</h3>
                <div className="mt-1 text-sm text-[#5B6B80]">{body}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${band} bg-[#F4F7FB]`}>
        <div className={`${wrap} flex flex-col gap-[34px]`}>
          <div className="flex flex-col gap-2.5">
            <div className={eyebrow}>STUDENT STORIES</div>
            <h2 className={h2}>Heard from our graduates</h2>
          </div>
          <div className={`${cols(300)} gap-[22px]`}>
            {[1, 2, 3].map((n) => (
              <figure key={n} className="m-0 flex flex-col gap-[18px] rounded-[10px] bg-white p-7">
                <div aria-hidden="true" className="font-display text-[56px] leading-[0.6] text-site-accent">
                  &ldquo;
                </div>
                <blockquote className="m-0 text-[15px] leading-[1.75] text-[#3A4A5E]">
                  [Testimonial in the student&apos;s own words]
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className={`${photo} size-12 rounded-full text-[10px]`}>Photo</span>
                  <span>
                    <b>[Student name]</b>
                    <br />
                    <span className="text-[13px] text-[#5B6B80]">[Role · course]</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} flex flex-wrap items-start gap-12 ${gapTop}`}>
        <div className="flex flex-[1_1_min(100%,460px)] flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <div className={eyebrow}>CAGS INSIGHTS</div>
            <h2 className={h2}>From the blog</h2>
          </div>
          {posts.map((p) => (
            <a key={p} href="#" className="flex gap-4 text-site-ink hover:text-site-ink">
              <span className={`${photo} aspect-[4/3] w-[104px] shrink-0 rounded-lg text-xs sm:w-[140px]`}>Post image</span>
              <span className="flex flex-col gap-1.5">
                <span className="text-xs text-[#5B6B80]">[Date]</span>
                <b className="font-display text-lg leading-snug font-semibold text-site-navy">{p}</b>
                <span className="text-[13px] font-semibold text-site-accent-dark">Read more →</span>
              </span>
            </a>
          ))}
        </div>
        <div className="flex flex-[1_1_min(100%,420px)] flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <div id="faqs" className={eyebrow}>
              FAQS
            </div>
            <h2 className={h2}>Good to know</h2>
          </div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-b border-[#E6EAF0] py-4">
              <summary className="flex cursor-pointer list-none justify-between gap-4 text-base font-semibold">
                {q}
                <span aria-hidden="true" className="text-site-accent-dark">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">–</span>
                </span>
              </summary>
              <p className="mt-2.5 mb-0 text-sm leading-[1.7] text-[#5B6B80]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Contact />

      <section className={`${wrap} py-16 sm:py-[100px]`}>
        <div className="flex flex-wrap overflow-hidden rounded-xl bg-site-navy text-white">
          <div className="flex flex-[1_1_min(100%,460px)] flex-col gap-4 p-7 sm:p-14">
            <h2 className={`${h2} text-white`}>Ready to begin?</h2>
            <p className="m-0 text-base leading-[1.7] text-[#B9C6D8]">
              Register once and get your student ID by email. Then enroll, pay and book practicals in the CAGS Hub.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/register" className={`${btn} bg-white text-site-navy hover:text-site-navy`}>
                Register now
              </Link>
              <a href={WHATSAPP} className={`${btn} border border-white/50 text-white hover:text-white`}>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="flex min-h-[220px] flex-[1_1_min(100%,360px)] items-center sm:min-h-[300px] justify-center bg-[#1B2C44] text-[13px] text-[#8FA3BF]">
            Gem expert photo
          </div>
        </div>
      </section>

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

function Header() {
  return (
    <header className="relative z-[2] border-b border-[#E6EAF0] bg-white">
      <div className={`${wrap} flex h-[72px] items-center gap-2 sm:h-[84px] sm:gap-3`}>
        <a href="#top" className="mr-auto flex items-center gap-3 text-site-navy hover:text-site-navy">
          <span className="flex size-11 items-center justify-center rounded-lg bg-site-navy">
            <GemMark stroke="#FFFFFF" />
          </span>
          <span className="flex flex-col leading-[1.15]">
            <span className="font-display text-[22px] font-bold">CAGS</span>
            <span className="hidden text-[11px] tracking-[0.06em] text-[#5B6B80] sm:block">
              CEYLON ACADEMY OF GEMMOLOGICAL SCIENCE
            </span>
          </span>
        </a>
        <nav aria-label="Main" className="mr-4 hidden gap-8 text-[15px] font-medium lg:flex">
          {nav.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              className={`text-site-navy hover:text-site-accent-dark ${i === 0 ? "border-b-2 border-site-accent pb-1" : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <Link
          href="/login"
          className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-site-navy px-4 text-sm font-semibold whitespace-nowrap text-white hover:text-white sm:h-[46px] sm:px-6"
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

function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-center sm:min-h-[640px] overflow-hidden bg-site-ink text-white">
      {/* Placeholder for the muted, looping hero video. */}
      <div className="absolute inset-0 hidden items-start justify-end bg-[#1B2C44] p-6 text-[13px] text-[#8FA3BF] lg:flex">
        Hero background video · slow close-ups of sapphires under a loupe (muted, looping)
      </div>
      <div className="absolute inset-0 bg-[#1B2C44] lg:bg-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,26,43,0.92)_0%,rgba(15,26,43,0.55)_60%,rgba(15,26,43,0.2)_100%)]" />
      <div className={`${wrap} relative flex flex-col gap-[22px] pt-16 pb-24 sm:pt-20 sm:pb-28`}>
        <div className="text-[13px] font-semibold tracking-[0.16em] text-[#7CC0FF]">MALABE · SRI LANKA</div>
        <h1 className="m-0 max-w-[920px] font-display text-[38px] leading-[1.08] font-semibold sm:text-[52px] lg:text-[64px]">
          Where the world&apos;s finest gems meet <em className="font-medium text-[#9CD0FF]">expert training</em>
        </h1>
        <p className="m-0 max-w-[560px] text-base leading-[1.7] text-[#C9D4E3] sm:text-lg">
          Hands-on gemmology courses taught by industry professionals — from your first loupe to trading with confidence.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#courses" className={`${btn} bg-white text-site-navy hover:text-site-navy`}>
            Explore courses
          </a>
          <a href="#watch" className={`${btn} border border-white/50 pr-6 pl-3 text-white hover:text-white`}>
            <span className="flex size-7 items-center justify-center rounded-full bg-white">
              <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4v16l13-8z" fill="#172E4A" />
              </svg>
            </span>
            Watch the academy
          </a>
        </div>
      </div>
    </section>
  );
}

function VideoTile({
  label,
  sub,
  aria,
  big,
  className = "",
}: {
  label: string;
  sub?: string;
  aria: string;
  big?: boolean;
  className?: string;
}) {
  const size = big ? "size-[84px]" : "size-14";
  return (
    <div className={`relative flex aspect-video items-center justify-center rounded-[10px] bg-[#1B2C44] ${className}`}>
      <button type="button" aria-label={aria} className={`${size} flex cursor-pointer items-center justify-center rounded-full border-none bg-white`}>
        <svg width={big ? 30 : 20} height={big ? 30 : 20} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4v16l13-8z" fill="#172E4A" />
        </svg>
      </button>
      <div className={`absolute ${big ? "bottom-[18px] left-[22px]" : "bottom-3 left-4 text-sm"} font-semibold`}>
        {label}
        {sub && <div className="text-[13px] font-normal text-[#8FA3BF]">{sub}</div>}
      </div>
    </div>
  );
}

function Contact() {
  const field = "h-[46px] w-full rounded-[7px] border border-[#D3DCE8] bg-white px-3 text-sm font-normal";
  const label = "flex flex-col gap-1.5 text-[13px] font-semibold";
  const card = "rounded-[10px] bg-white p-[18px]";
  const cardLabel = "text-xs font-semibold tracking-[0.08em] text-site-accent-dark";
  return (
    <section id="contact" className={`${band} bg-[#F4F7FB]`}>
      <div className={`${wrap} flex flex-col gap-[34px]`}>
        <div className="flex flex-col gap-2.5">
          <div className={eyebrow}>CONTACT</div>
          <h2 className={h2}>Visit, call or message us</h2>
        </div>
        <div className="flex flex-wrap items-stretch gap-6">
          <div className="flex flex-[1_1_min(100%,420px)] flex-col gap-4">
            <div className={`${cols(190)} gap-3.5`}>
              <div className={card}>
                <div className={cardLabel}>ADDRESS</div>
                <div className="mt-1.5 text-[15px] leading-relaxed">
                  No 867/9, Kaduwela Road,
                  <br />
                  Malabe, Sri Lanka
                </div>
              </div>
              <div className={card}>
                <div className={cardLabel}>PHONE &amp; WHATSAPP</div>
                <a href={WHATSAPP} className="mt-1.5 block text-[15px] text-site-ink hover:text-site-ink">
                  +94 77 757 2970
                </a>
              </div>
              <div className={card}>
                <div className={cardLabel}>EMAIL</div>
                <div className="mt-1.5 text-[15px]">[Email address]</div>
              </div>
              <div className={card}>
                <div className={cardLabel}>OPEN</div>
                <div className="mt-1.5 text-[15px]">[Opening hours]</div>
              </div>
            </div>
            <div className={`${photo} min-h-60 flex-1 rounded-[10px]`}>Google Map · Malabe campus</div>
          </div>
          {/* Sample only: the email provider is not chosen yet, so this form sends nothing. */}
          <form className="flex flex-[1_1_min(100%,380px)] flex-col gap-3.5 rounded-[10px] bg-white p-5 sm:p-7">
            <h3 className={h3}>Send us a message</h3>
            <label className={label}>
              Name
              <input type="text" name="name" autoComplete="name" className={field} />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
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
              <select name="course" className={`${field} px-2.5`}>
                <option>General question</option>
                {courses.slice(0, 4).map((c) => (
                  <option key={c.slug}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className={label}>
              Message
              <textarea name="message" rows={4} className="w-full resize-y rounded-[7px] border border-[#D3DCE8] px-3 py-2.5 text-sm font-normal" />
            </label>
            <button type="button" className={`${btn} cursor-pointer border-none bg-site-navy text-[15px] text-white`}>
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const link = "text-[#B9C6D8] hover:text-white";
  return (
    <footer className="bg-site-ink pt-16 pb-7 text-[#B9C6D8]">
      <div className={`${wrap} ${cols(200)} gap-8 text-sm leading-loose`}>
        <div>
          <div className="font-display text-2xl font-bold text-white">CAGS</div>
          <div className="mt-1.5 leading-[1.7]">
            Sri Lanka&apos;s practical gemmology academy — identification, testing and professional gem trading.
          </div>
        </div>
        <div className="flex flex-col">
          <div className="mb-1.5 font-semibold text-white">Explore</div>
          <a href="#about" className={link}>About</a>
          <a href="#courses" className={link}>Courses</a>
          <a href="#facilities" className={link}>Facilities</a>
          <a href="#contact" className={link}>Contact</a>
        </div>
        <div className="flex flex-col">
          <div className="mb-1.5 font-semibold text-white">Students &amp; staff</div>
          <Link href="/register" className={link}>Register</Link>
          <Link href="/login" className={link}>CAGS Hub login</Link>
          <Link href="/staff/login" className={link}>Staff login</Link>
          <a href="#faqs" className={link}>FAQs</a>
        </div>
        <div>
          <div className="mb-1.5 font-semibold text-white">Visit us</div>
          <div className="leading-[1.7]">
            No 867/9, Kaduwela Road,
            <br />
            Malabe, Sri Lanka
          </div>
          <a href={WHATSAPP} className={link}>
            WhatsApp +94 77 757 2970
          </a>
          <div className="mt-2 flex gap-3">
            {["LinkedIn", "Instagram", "Facebook", "YouTube"].map((s) => (
              <a key={s} href="#" className="text-[13px] text-white underline! hover:text-white">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className={`${wrap} mt-9`}>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#243650] pt-5 text-[13px]">
          <span>© 2026 Ceylon Academy of Gemmological Science</span>
          <span>
            <a href="#" className={link}>Privacy policy</a> · <a href="#" className={link}>Terms</a> ·{" "}
            <a href="#" className={link}>Refund policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
