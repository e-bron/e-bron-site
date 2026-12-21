"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CircleCheck, LoaderCircle, MapPin } from "lucide-react";
import {
  businessTypes,
  districts,
  staffSizes,
  stepFields,
  validate,
  type Registration,
  type RegistrationErrors,
} from "@/lib/registration";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LocationPicker = dynamic(() => import("@/components/map/location-picker"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-surface-2" />,
});

const STEPS = ["Biznes", "Ünvan", "Əlaqə"];

const initial: Registration = {
  businessType: "",
  businessName: "",
  staffSize: "",
  district: "",
  address: "",
  lat: null,
  lng: null,
  fullName: "",
  phone: "+994 ",
  email: "",
  consent: false,
};

export function RegistrationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Registration>(initial);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [failure, setFailure] = useState<string | null>(null);

  function set<K extends keyof Registration>(key: K, value: Registration[K]) {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function next() {
    const e = validate(data, stepFields[step]);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => s + 1);
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setStatus("sending");
    setFailure(null);
    try {
      const res = await fetch("/api/qeydiyyat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        if (typeof json.message === "string") setFailure(json.message);
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-surface p-10 text-center"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CircleCheck className="size-8" />
        </span>
        <h2 className="font-display text-2xl font-semibold text-fg">Müraciətiniz qəbul edildi</h2>
        <p className="max-w-sm text-muted">
          Təşəkkür edirik, {data.fullName.split(" ")[0]}! Komandamız 1 iş günü ərzində <b className="text-fg">{data.phone}</b>{" "}
          nömrəsi ilə əlaqə saxlayacaq və <b className="text-fg">{data.businessName}</b> profilini aktivləşdirəcək.
        </p>
        <Link href="/" className={buttonClasses("secondary")}>
          Ana səhifəyə qayıt
        </Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col rounded-3xl border border-line bg-surface">
      <ol className="flex items-center gap-2 border-b border-line p-5 sm:p-6">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                i < step && "bg-emerald-500 text-white",
                i === step && "bg-ink-900 text-white dark:bg-brand-400 dark:text-ink-950",
                i > step && "border border-line text-muted",
              )}
            >
              {i < step ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
            </span>
            <span className={cn("text-sm font-medium", i === step ? "text-fg" : "text-muted")}>{s}</span>
            {i < STEPS.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-line sm:block" />}
          </li>
        ))}
      </ol>

      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-6"
          >
            {step === 0 && (
              <>
                <Field label="Biznes növü" error={errors.businessType}>
                  <div className="grid grid-cols-2 gap-2">
                    {businessTypes.map((t) => (
                      <ChoiceButton key={t.value} active={data.businessType === t.value} onClick={() => set("businessType", t.value)}>
                        {t.label}
                      </ChoiceButton>
                    ))}
                  </div>
                </Field>
                <Field label="Biznesin adı" htmlFor="businessName" error={errors.businessName}>
                  <input
                    id="businessName"
                    value={data.businessName}
                    onChange={(e) => set("businessName", e.target.value)}
                    placeholder="Məs. Gentleman's Barber"
                    className={inputCls(errors.businessName)}
                    autoComplete="organization"
                  />
                </Field>
                <Field label="Usta sayı" error={errors.staffSize}>
                  <div className="grid grid-cols-4 gap-2">
                    {staffSizes.map((s) => (
                      <ChoiceButton key={s} active={data.staffSize === s} onClick={() => set("staffSize", s)}>
                        {s}
                      </ChoiceButton>
                    ))}
                  </div>
                </Field>
              </>
            )}

            {step === 1 && (
              <>
                <div className="grid gap-6 sm:grid-cols-[1fr_1.6fr]">
                  <Field label="Rayon / şəhər" htmlFor="district" error={errors.district}>
                    <select
                      id="district"
                      value={data.district}
                      onChange={(e) => set("district", e.target.value)}
                      className={inputCls(errors.district)}
                    >
                      <option value="">Seçin</option>
                      {districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Ünvan" htmlFor="address" error={errors.address}>
                    <input
                      id="address"
                      value={data.address}
                      onChange={(e) => set("address", e.target.value)}
                      placeholder="Küçə, bina, mərtəbə"
                      className={inputCls(errors.address)}
                      autoComplete="street-address"
                    />
                  </Field>
                </div>
                <Field label="Xəritədə yer" error={errors.lat}>
                  <div
                    className={cn(
                      "relative h-72 overflow-hidden rounded-2xl border",
                      errors.lat ? "border-rose-500" : "border-line",
                    )}
                  >
                    <LocationPicker
                      value={data.lat !== null && data.lng !== null ? [data.lat, data.lng] : null}
                      onChange={(lat, lng) => {
                        setData((d) => ({ ...d, lat, lng }));
                        setErrors((e) => ({ ...e, lat: undefined }));
                      }}
                    />
                    <span className="pointer-events-none absolute top-3 left-1/2 z-[500] -translate-x-1/2 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-medium text-fg shadow">
                      <MapPin className="mr-1 inline size-3.5 text-brand-500" />
                      {data.lat !== null ? "Yer seçildi — sürüşdürərək dəqiqləşdirin" : "Salonun yerinə klikləyin"}
                    </span>
                  </div>
                </Field>
              </>
            )}

            {step === 2 && (
              <>
                <Field label="Ad və soyad" htmlFor="fullName" error={errors.fullName}>
                  <input
                    id="fullName"
                    value={data.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    className={inputCls(errors.fullName)}
                    autoComplete="name"
                  />
                </Field>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Mobil nömrə" htmlFor="phone" error={errors.phone}>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      value={data.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="+994 50 123 45 67"
                      className={inputCls(errors.phone)}
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="E-poçt" htmlFor="email" error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      value={data.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="ad@salon.az"
                      className={inputCls(errors.email)}
                      autoComplete="email"
                    />
                  </Field>
                </div>
                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                    <input
                      type="checkbox"
                      checked={data.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      className="mt-0.5 size-4 accent-brand-600"
                    />
                    <span>
                      Məlumatlarımın müraciətə baxılması məqsədilə E-Bron tərəfindən{" "}
                      <Link
                        href="/mexfilik"
                        target="_blank"
                        className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-brand-500"
                      >
                        Məxfilik siyasətinə
                      </Link>{" "}
                      uyğun emal olunmasına razıyam və{" "}
                      <Link
                        href="/sertler"
                        target="_blank"
                        className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-brand-500"
                      >
                        İstifadə şərtləri
                      </Link>{" "}
                      ilə tanış oldum.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.consent}</p>}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {status === "error" && (
          <p role="alert" className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            {failure ?? "Müraciət göndərilmədi. Məlumatları yoxlayıb yenidən cəhd edin."}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line p-5 sm:px-8">
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className={cn(buttonClasses("ghost"), step === 0 && "invisible")}
        >
          <ArrowLeft className="size-4" />
          Geri
        </button>
        <button type="submit" disabled={status === "sending"} className={buttonClasses("primary")}>
          {status === "sending" ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Göndərilir…
            </>
          ) : step < STEPS.length - 1 ? (
            <>
              Davam et
              <ArrowRight className="size-4" />
            </>
          ) : (
            <>
              Müraciəti göndər
              <Check className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function inputCls(error?: string) {
  return cn(
    "h-12 w-full rounded-xl border bg-bg px-4 text-[15px] text-fg outline-none transition-colors placeholder:text-muted/70 focus:border-ink-400 dark:focus:border-brand-500",
    error ? "border-rose-500" : "border-line",
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="text-sm font-medium text-fg">
          {label}
        </label>
      ) : (
        <span className="text-sm font-medium text-fg">{label}</span>
      )}
      {children}
      {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}

function ChoiceButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-12 rounded-xl border px-3 text-sm font-medium transition-colors",
        active
          ? "border-ink-900 bg-ink-900 text-white dark:border-brand-400 dark:bg-brand-400 dark:text-ink-950"
          : "border-line bg-bg text-fg hover:border-line-strong",
      )}
    >
      {children}
    </button>
  );
}
