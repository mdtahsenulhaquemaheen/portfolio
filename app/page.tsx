import { Mail, GraduationCap } from "lucide-react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";

const focus = [
  ["Rubric-based assessment", "Following instructions precisely and comparing responses against the criteria a task states."],
  ["Content review", "Checking relevance, factual support, clarity, grammar and internal consistency."],
  ["Fact-checking and sources", "Digital research, judging sources, and spotting unsupported claims or contradictions."],
  ["Comparison and ranking", "Ranking responses against task-specific quality criteria."],
  ["Annotation foundations", "Text classification, categorization and core data annotation concepts."],
];
const skills = [
  ["Programming", "C, C++, C#, Java, JavaScript, Python"],
  ["Web fundamentals", "HTML, CSS"],
  ["CS fundamentals", "Data structures and algorithms, logical reasoning, problem-solving"],
  ["Digital skills", "Data entry, online research, source assessment, proofreading, digital file management"],
];
const strengths = ["Critical thinking", "Attention to detail", "Written communication", "Careful instruction following", "Time management", "Independent learning"];
const edu = [
  ["2026 – Present", "BSc in Computer Science and Engineering", "European University of Bangladesh"],
  ["2024", "Higher Secondary Certificate (HSC)", "Pallabi Government College"],
  ["2022", "Secondary School Certificate (SSC)", "Darus-Salam Government High School"],
];
const EMAIL = "mdtahsenulhaquemaheen@gmail.com";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <section id="about" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12">
            <h2 className="font-display text-4xl md:col-span-4">About</h2>
            <div className="space-y-6 text-lg leading-relaxed md:col-span-8 md:max-w-2xl">
              <p>I&apos;m a Computer Science and Engineering student who enjoys the careful side of AI work: reading a response, asking whether it actually answers the question, and checking whether each claim holds up.</p>
              <p>My approach is simple. Read the instructions twice, judge against the stated criteria rather than a hunch, and explain the decision in plain written English. I bring programming and problem-solving fundamentals, so I understand the systems whose output I review.</p>
              <p className="text-mute">I work in Bangla (native) and English (advanced), and I&apos;m looking for roles in AI training, AI response evaluation, data annotation and content quality assessment.</p>
            </div>
          </div>
        </section>

        <section id="focus" className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <h2 className="font-display text-4xl">AI training and content evaluation</h2>
            <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {focus.map(([t, d], i) => (
                <div key={t} className={`border-t border-paper/25 pt-5 ${i === 4 ? "md:col-span-2 md:max-w-md" : ""}`}>
                  <dt className="font-display text-2xl text-brassLt">{t}</dt>
                  <dd className="mt-2 text-paper/80">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="font-display text-4xl">Skills</h2>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {skills.map(([k, v]) => (
              <div key={k} className="grid gap-2 py-6 md:grid-cols-12"><h3 className="font-display text-xl md:col-span-4">{k}</h3><p className="text-mute md:col-span-8">{v}</p></div>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-3" aria-label="Core strengths">
            {strengths.map((s) => <li key={s} className="rounded-full border border-line px-4 py-2 text-sm">{s}</li>)}
          </ul>
        </section>

        <section id="education" className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12">
            <h2 className="font-display text-4xl md:col-span-4">Education</h2>
            <ol className="md:col-span-8">
              {edu.map(([y, d, s]) => (
                <li key={d} className="grid gap-1 border-b border-line py-6 first:pt-0 md:grid-cols-12">
                  <span className="text-sm text-brass md:col-span-3">{y}</span>
                  <div className="md:col-span-9"><p className="flex items-center gap-2 font-display text-2xl"><GraduationCap size={20} aria-hidden />{d}</p><p className="mt-1 text-mute">{s}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-6 py-28">
            <h2 className="max-w-3xl font-display text-5xl leading-tight md:text-6xl">Hiring for AI evaluation or annotation? Let&apos;s talk.</h2>
            <p className="mt-6 max-w-xl text-lg text-paper/80">I&apos;m open to entry-level remote roles and happy to take a short sample task.</p>
            <a href={`mailto:${EMAIL}`} className="mt-10 inline-flex items-center gap-3 rounded-full bg-brassLt px-8 py-4 text-ink transition hover:bg-paper"><Mail size={18} aria-hidden />{EMAIL}</a>
          </div>
        </section>
      </main>
      <footer className="bg-ink text-paper/70"><div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 border-t border-paper/20 px-6 py-8 text-sm">
        <p>© {new Date().getFullYear()} MD Tahsenul Haque Maheen</p>
        <p>Careful reading, clear judgment.</p>
        <a href={`mailto:${EMAIL}`} className="hover:text-brassLt">Email</a>
      </div></footer>
    </>
  );
}
