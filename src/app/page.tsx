import AmbientStage from "@/components/AmbientStage";
import WorkShowcase from "@/components/WorkShowcase";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090b10] text-zinc-100 selection:bg-sky-400/30">
      <AmbientStage />

      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-8">
        <span className="font-mono text-sm tracking-tight text-sky-300">
          $ whoooami.fyi
        </span>
        <nav className="flex gap-6 text-sm text-zinc-400">
          <a href="#work" className="transition hover:text-zinc-100">Work</a>
          <a href="#about" className="transition hover:text-zinc-100">About</a>
          <a href="#contact" className="transition hover:text-zinc-100">Contact</a>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        <section className="py-16 md:py-24">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-sky-300">
            Physics • Code • Visual Art
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
            Satyam Shekhar Jha
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
            Investigating physical systems, building computational simulations,
            and crafting visual art. Welcome to my living notebook and portfolio.
          </p>
        </section>

        <WorkShowcase projects={PROJECTS} />

        <section id="about" className="border-t border-white/10 py-16">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">About</h2>
          <p className="max-w-2xl leading-relaxed text-zinc-400">
            whoooami.fyi unites research, code experiments, and visual art in a
            custom interactive medium engineered from scratch.
          </p>
        </section>
      </main>

      <footer id="contact" className="mx-auto max-w-4xl border-t border-white/10 px-6 py-10 text-sm text-zinc-500">
        <p>Satyam Shekhar Jha — GitHub (Satyamjha2) • Google Scholar • Email</p>
      </footer>
    </div>
  );
}