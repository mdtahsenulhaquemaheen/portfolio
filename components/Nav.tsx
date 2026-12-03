"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["About", "about"], ["Focus", "focus"], ["Skills", "skills"], ["Education", "education"], ["Contact", "contact"]] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-paper/90 backdrop-blur border-b border-line py-3" : "py-5"}`}>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <a href="#top" className="font-display text-xl tracking-tight">Maheen</a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`relative pb-1 text-sm transition-colors hover:text-brass ${active === id ? "text-ink" : "text-mute"}`}>
              {l}<span className={`absolute inset-x-0 -bottom-0.5 h-px bg-brass transition-transform duration-300 origin-left ${active === id ? "scale-x-100" : "scale-x-0"}`} />
            </a></li>
          ))}
          <li><a href="#contact" className="rounded-full bg-ink px-5 py-2 text-sm text-paper transition hover:bg-brass">Let&apos;s Talk</a></li>
        </ul>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="mx-6 mt-3 flex flex-col gap-1 border-t border-line bg-paper py-3 md:hidden">
          {links.map(([l, id]) => <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="block py-2 text-lg">{l}</a></li>)}
          <li><a onClick={() => setOpen(false)} href="#contact" className="mt-2 inline-block rounded-full bg-ink px-5 py-2 text-paper">Let&apos;s Talk</a></li>
        </ul>
      )}
    </header>
  );
}
