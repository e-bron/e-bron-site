import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SalonExplorer } from "@/components/map/salon-explorer";

export function MapSection() {
  return (
    <section id="xerite" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          align="left"
          eyebrow="Xəritə"
          title="Yaxınlığındakı bərbər və gözəllik salonlarını kəşf et"
          description="Bütün salonlar bir xəritədə: reytinqi, qiymətləri və ən yaxın boş vaxtı ilə. Birini seç — qalanını biz həll edirik."
        />
        <Reveal>
          <ButtonLink href="/xerite" variant="secondary">
            Tam ekran xəritə
            <ArrowRight className="size-4" />
          </ButtonLink>
        </Reveal>
      </div>
      <Reveal className="mt-12" y={24}>
        <SalonExplorer />
      </Reveal>
      <p className="mt-4 text-xs text-muted">Xəritədəki salonlar nümunə məqsədilə göstərilir.</p>
    </section>
  );
}
