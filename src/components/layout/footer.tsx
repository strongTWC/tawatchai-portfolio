import { profile } from "@/data/profile";
import { T } from "@/lib/i18n/t";
import { FooterNav } from "@/components/layout/footer-nav";
import { ui } from "@/i18n/ui";


export function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-ink-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p lang="en" className="font-serif text-4xl font-light tracking-tight sm:text-5xl">
              Tawatchai<span className="text-teal-light">.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-light">
              <T en={ui.footer.tagline.en} th={ui.footer.tagline.th} />
            </p>
          </div>
          <FooterNav />
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p lang="en" className="font-mono text-xs tracking-wide text-stone-light" data-testid="footer-copyright">
            © {new Date().getFullYear()} {profile.name} · Portfolio
          </p>
          <a
            href={`mailto:${profile.email}`}
            lang="en"
            data-testid="footer-email"
            className="inline-flex min-h-control-sm items-center font-mono text-xs tracking-wide text-stone-light transition-colors duration-control hover:text-ivory"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
