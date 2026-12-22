"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  Layers3,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useAuth } from "@/src/contexts/AuthContext";
import NeonGlyphs from "@/src/components/animations/NeonGlyphs";

const neonColors = ["#a6f3fa", "#ea6fe0", "#6fd6f7", "#d351b6", "#5aaef0"];

const features = [
  {
    icon: Bookmark,
    title: "Keep it all together",
    description:
      "Save the articles, tools, and ideas you want to come back to in one organized home.",
    image: "/Organize.png",
    imageAlt: "A colorful bookshelf filled with books",
    eyebrow: "ORGANIZE",
    accent: "text-cyan-200",
  },
  {
    icon: Layers3,
    title: "Make it yours",
    description:
      "Use collections and tags to shape a library that makes sense to you.",
    image: "/Own.png",
    imageAlt: "A person handing over a key in a sunlit room",
    eyebrow: "MAKE IT YOURS",
    accent: "text-sky-200",
  },
  {
    icon: Search,
    title: "Find the good stuff",
    description:
      "Search across your collection and spend less time retracing your steps.",
    image: "/Search.png",
    imageAlt: "A person searching for information on a laptop",
    eyebrow: "SEARCH",
    accent: "text-fuchsia-200",
  },
  {
    icon: ShieldCheck,
    title: "Always within reach",
    description:
      "Sign in from your devices and pick up right where you left off.",
    image: "/Reach.png",
    imageAlt: "A person reaching for a binder on a shelf",
    eyebrow: "ANYWHERE",
    accent: "text-violet-200",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your space",
    description: "Sign up in a moment. Your personal library is ready to go.",
  },
  {
    number: "02",
    title: "Save what matters",
    description: "Add a link, give it a name, and keep the context with it.",
  },
  {
    number: "03",
    title: "Find it when you need it",
    description: "Search, browse, and get back to the things worth keeping.",
  },
];

const faqs = [
  {
    question: "How do I add a bookmark?",
    answer:
      "Open your bookmarks and choose New Bookmark. Add a URL, title, and any details or tags that will help you find it later.",
  },
  {
    question: "Can I organize bookmarks into collections?",
    answer:
      "Yes. Create collections and use tags to group links around your projects, interests, or however you like to work.",
  },
  {
    question: "Can I access my bookmarks on different devices?",
    answer:
      "Your collection is tied to your account, so you can sign in from another device to access your saved bookmarks.",
  },
  {
    question: "What if I forget where I saved a link?",
    answer:
      "Search your bookmarks by title, description, or tags to quickly track down the link you need.",
  },
];

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const goToBookmarks = () => {
    router.push(isAuthenticated ? "/bookmarks" : "/login");
  };

  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#1d232a] text-white selection:bg-fuchsia-300/30"
    >
      <header className="relative z-20 border-b border-white/[0.08] bg-[#080b14]/80 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-cyan-100/20 bg-cyan-200/10 text-cyan-100 shadow-[0_0_24px_rgba(111,214,247,0.12)] transition group-hover:bg-cyan-200/15">
              <Bookmark size={20} strokeWidth={2.2} />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-white sm:text-base">
              bookmark<span className="text-cyan-200">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#features">
              Features
            </a>
            <a className="transition hover:text-white" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-white" href="#faq">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={isAuthenticated ? "/bookmarks" : "/login"}
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:inline-flex"
            >
              {isAuthenticated ? "My bookmarks" : "Log in"}
            </Link>
            <button
              type="button"
              onClick={goToBookmarks}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
            >
              {isAuthenticated ? "Open library" : "Get started"}
              <ArrowUpRight size={15} />
            </button>
          </div>
        </nav>
      </header>

      <section className="relative isolate flex min-h-[690px] items-center overflow-hidden sm:min-h-[740px]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_68%_45%,rgba(72,73,135,0.22),transparent_52%),linear-gradient(180deg,#0b1020_0%,#080b14_100%)]" />
        <NeonGlyphs
          colors={neonColors}
          cellSize={16}
          depth={12}
          tilt={25}
          turn={0}
          perspective={60}
          sway={0.5}
          density={0.1}
          speed={0.15}
          trails={0.25}
          glow={0.75}
          scramble={0.5}
          fade={0.75}
          aberration={0.5}
          mouseInteraction
          burstOnClick
          className="z-0 opacity-60"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#080b14_0%,rgba(8,11,20,0.94)_32%,rgba(8,11,20,0.55)_68%,rgba(8,11,20,0.28)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#080b14] to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem]">
              Keep the links
              <br />
              <span className="bg-gradient-to-r from-cyan-200 via-sky-200 to-fuchsia-200 bg-clip-text text-transparent">
                worth keeping.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Your favorite reads, useful tools, and bright ideas deserve
              somewhere better than another open tab. Save them, sort them, find
              them again.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={goToBookmarks}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-200 to-sky-200 px-6 text-sm font-semibold text-slate-950 shadow-[0_10px_36px_rgba(111,214,247,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_42px_rgba(111,214,247,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100"
              >
                {isAuthenticated ? "Go to my bookmarks" : "Start your library"}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
              <a
                href="#features"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Take a look
                <ArrowDown size={15} />
              </a>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
              <Check size={16} className="text-cyan-200" />
              Free to use. No clutter, just your collection.
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-cyan-300/10 via-transparent to-fuchsia-300/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#111625]/90 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Your library
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    A home for your good finds
                  </p>
                </div>
                <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-200/10 text-cyan-100">
                  <Bookmark size={17} />
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3.5 py-3 text-sm text-slate-400">
                <Search size={16} className="text-slate-500" />
                Search your bookmarks
                <span className="ml-auto rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500">
                  Ctrl K
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  Recently saved
                </p>
                <span className="text-xs text-slate-500">See all</span>
              </div>
              <div className="mt-3 space-y-2.5">
                <LibraryItem
                  initials="A"
                  color="bg-violet-300/15 text-violet-200"
                  title="A guide to better ideas"
                  domain="read.cv"
                  tag="Reading"
                />
                <LibraryItem
                  initials="S"
                  color="bg-cyan-300/15 text-cyan-200"
                  title="Tiny tools, big focus"
                  domain="useful.tools"
                  tag="Inspiration"
                />
                <LibraryItem
                  initials="W"
                  color="bg-fuchsia-300/15 text-fuchsia-200"
                  title="The art of a good workspace"
                  domain="fieldnotes.design"
                  tag="Design"
                />
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                <span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
                Your next great find has a place to land.
              </div>
            </div>
            <div className="absolute -right-3 top-14 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#171d2d]/95 px-3.5 py-2.5 text-xs text-slate-200 shadow-xl sm:flex">
              <Zap size={14} className="text-amber-200" />
              Find it in a flash
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#171d2d]/95 px-3.5 py-2.5 text-xs text-slate-200 shadow-xl sm:flex">
              <Layers3 size={14} className="text-fuchsia-200" />
              Neatly in its place
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
              Less searching, more finding
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Your bookmarks, in their element.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-400">
              A thoughtful space to collect the things you don’t want to lose in
              the scroll.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:flex lg:items-center lg:justify-center lg:gap-0 lg:px-6">
            {features.map(
              (
                {
                  icon: Icon,
                  title,
                  description,
                  accent,
                  image,
                  imageAlt,
                  eyebrow,
                },
                index,
              ) => (
                <article
                  key={title}
                  className={`group relative mx-auto aspect-[0.78] w-full max-w-[270px] overflow-hidden rounded-[24px] border border-white/15 bg-[#111625] shadow-[0_24px_70px_rgba(0,0,0,0.38)] transition duration-500 motion-reduce:transition-none lg:mx-0 lg:w-[260px] lg:max-w-none lg:shrink-0 lg:-mx-3 xl:w-[300px] xl:-mx-5 ${
                    index === 0
                      ? "lg:z-0 lg:translate-y-5 lg:-rotate-[10deg] lg:scale-[0.92]"
                      : index === 1
                        ? "lg:z-10 lg:-rotate-[4deg] lg:scale-[1.02]"
                        : index === 2
                          ? "lg:z-20 lg:rotate-[4deg] lg:scale-[1.02]"
                          : "lg:z-0 lg:translate-y-5 lg:rotate-[10deg] lg:scale-[0.92]"
                  } hover:z-30 hover:-translate-y-2 hover:scale-[1.04]`}
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 270px"
                    className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-[#080b14]/55 to-[#080b14]/5" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/30 backdrop-blur-md ${accent}`}
                      >
                        <Icon size={19} />
                      </span>
                      <span className="font-mono text-xs tracking-widest text-white/65">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-white/65">
                      {eyebrow}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-tight text-white sm:text-xl">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-200/85 sm:text-sm sm:leading-6">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-20 border-y border-white/[0.06] bg-[#0c101b] px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-200">
              Easy as 1, 2, keep
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From open tab to found again.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-400">
              Build a personal collection that works the way you think. No
              elaborate setup required.
            </p>
            <button
              type="button"
              onClick={goToBookmarks}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-100"
            >
              {isAuthenticated
                ? "Open your bookmarks"
                : "Make your first collection"}
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="relative rounded-2xl border border-white/[0.08] bg-[#111625] p-5 sm:p-6"
              >
                <p className="font-mono text-xs tracking-widest text-cyan-200/80">
                  {step.number}
                </p>
                <div className="my-7 flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-semibold text-white">
                  {index === 0 ? (
                    <Sparkles size={17} className="text-cyan-200" />
                  ) : index === 1 ? (
                    <Bookmark size={17} className="text-fuchsia-200" />
                  ) : (
                    <Search size={17} className="text-sky-200" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
              Good to know
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A few quick answers.
            </h2>
          </div>
          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-medium text-white marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 sm:text-base">
                  {faq.question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-slate-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-[#111625] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(111,214,247,0.16),transparent_55%),radial-gradient(ellipse_at_90%_0%,rgba(211,81,182,0.1),transparent_40%)]" />
          <div className="relative">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[0.06] text-cyan-100">
              <Bookmark size={21} />
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Keep the good things close.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
              Start a collection that feels like yours. Your next favorite link
              is only a click away.
            </p>
            <button
              type="button"
              onClick={goToBookmarks}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {isAuthenticated ? "Go to my bookmarks" : "Get started for free"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <Link
            href="/"
            className="font-semibold tracking-tight text-slate-300"
          >
            bookmark<span className="text-cyan-200">.</span>
          </Link>
          <p>Make room for the things worth keeping.</p>
          <a href="#top" className="transition hover:text-white">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}

function LibraryItem({
  initials,
  color,
  title,
  domain,
  tag,
}: {
  initials: string;
  color: string;
  title: string;
  domain: string;
  tag: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${color}`}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-100">{title}</p>
        <p className="mt-1 truncate text-xs text-slate-500">{domain}</p>
      </div>
      <span className="hidden rounded-full border border-white/[0.08] px-2.5 py-1 text-[10px] text-slate-400 sm:inline-flex">
        {tag}
      </span>
    </div>
  );
}
