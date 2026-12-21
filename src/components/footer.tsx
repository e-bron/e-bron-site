import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { ThemeSwitcher } from "./theme-toggle";

const columns = [
  {
    title: "Müştərilər",
    links: [
      { href: "/xerite", label: "Salonları xəritədə tap" },
      { href: "/#nece-isleyir", label: "Necə işləyir" },
      { href: "/#tetbiq", label: "Mobil tətbiq" },
      { href: "/#faq", label: "Tez-tez verilən suallar" },
    ],
  },
  {
    title: "Bizneslər",
    links: [
      { href: "/qeydiyyat", label: "Salonunu qeydiyyatdan keçir" },
      { href: "/#biznes", label: "İdarəetmə paneli" },
      { href: "/#qiymetler", label: "Versiyalar" },
      { href: "/#kimler-ucun", label: "Kimlər üçündür" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Kişi və qadın salonları üçün onlayn rezervasiya platforması. Müştəriləri ustalarla bir toxunuşla
            birləşdiririk.
          </p>
          <ThemeSwitcher />
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-fg">{col.title}</h3>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-fg">Əlaqə</h3>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            <li>
              <a href="mailto:info@e-bron.az" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                <Mail className="size-4" />
                info@e-bron.az
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="size-4" />
              Bakı, Azərbaycan
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:px-8">
          <p>© 2026 E-Bron. Bütün hüquqlar qorunur.</p>
          <nav aria-label="Hüquqi" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mexfilik" className="transition-colors hover:text-fg">
              Məxfilik siyasəti
            </Link>
            <Link href="/sertler" className="transition-colors hover:text-fg">
              İstifadə şərtləri
            </Link>
            <Link href="/mexfilik#hesabin-silinmesi" className="transition-colors hover:text-fg">
              Hesabın silinməsi
            </Link>
            <Link href="/privacy" hrefLang="en" className="transition-colors hover:text-fg">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
