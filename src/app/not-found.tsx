import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-32 text-center">
      <p className="font-display text-7xl font-semibold tracking-tight text-line-strong">404</p>
      <h1 className="font-display text-2xl font-semibold text-fg">Səhifə tapılmadı</h1>
      <p className="text-muted">Axtardığınız səhifə silinib və ya ünvan səhv yazılıb.</p>
      <ButtonLink href="/" variant="secondary">
        <ArrowLeft className="size-4" />
        Ana səhifə
      </ButtonLink>
    </div>
  );
}
