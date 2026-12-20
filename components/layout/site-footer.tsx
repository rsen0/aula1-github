import Link from "next/link";
import { Mark } from "@/components/brand/logo";
import { SubscribeForm } from "@/components/forms/subscribe-form";
import { footerNav, solutions } from "@/lib/navigation";
import { site } from "@/lib/site";

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <p className="footer-heading">{title}</p>
      <ul className="mt-4 space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="footer-link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-[#080e13]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[34rem]">
            <Link href="/" className="inline-flex items-center gap-2.5 text-ink" aria-label="OrionTrustLabs, home">
              <Mark className="h-10 w-10" />
              <span className="text-[15px] font-medium tracking-[-0.03em]">OrionTrustLabs</span>
            </Link>
            <p className="mt-4 max-w-[42ch] text-sm leading-6 text-mist">
              Blockchain infrastructure for security and protocol intelligence. Built for teams operating on-chain systems.
            </p>
            <p className="mt-3 text-[13px] leading-5 text-mist-dim">
              Platform capabilities described on this site are in development.
            </p>
          </div>
          <Link href="/contact" className="otl-btn otl-btn-light otl-btn-primary inline-flex items-center px-4 py-2.5 text-[13px]">
            Get in Touch
          </Link>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <FooterColumn title="Platform" items={footerNav.platform} />
          </div>
          <div className="lg:col-span-3">
            <FooterColumn
              title="Solutions"
              items={solutions.filter((item) => item.href !== "/solutions")}
            />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Company" items={footerNav.company} />
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="footer-heading">Insights</p>
            <p className="mt-4 max-w-[36ch] text-sm leading-6 text-mist">
              Subscribe for new engineering notes. We do not send promotional mail.
            </p>
            <div className="mt-4">
              <SubscribeForm source="footer" compact />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-5 text-sm text-mist-dim sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.name}.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="footer-link">
                {site.email}
              </a>
            ) : null}
            {site.linkedin ? (
              <a href={site.linkedin} className="footer-link" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="footer-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
