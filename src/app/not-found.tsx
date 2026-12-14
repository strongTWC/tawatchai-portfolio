import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { T } from "@/lib/i18n/t";
import { ui } from "@/i18n/ui";

const c = ui.notFound;

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-start justify-center px-6 py-32 sm:px-10 lg:px-16">
      <p className="font-mono text-xs uppercase tracking-widest2 text-teal">
        <T en={c.eyebrow.en} th={c.eyebrow.th} />
      </p>
      <h1 className="mt-6 font-serif text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
        <T
          en={<>{c.titleA.en}<em className="italic text-teal">{c.titleEm.en}</em></>}
          th={<>{c.titleA.th}<em className="text-teal">{c.titleEm.th}</em>{c.titleB.th}</>}
        />
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-stone">
        <T en={c.body.en} th={c.body.th} />
      </p>
      <Link
        href="/"
        data-testid="not-found-back-home-link"
        className="mt-10 inline-flex items-center gap-3 border border-ink bg-ink px-7 py-4 font-mono text-xs uppercase tracking-widest text-ivory transition-colors duration-300 hover:bg-transparent hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        <T en={c.back.en} th={c.back.th} />
      </Link>
    </section>
  );
}
