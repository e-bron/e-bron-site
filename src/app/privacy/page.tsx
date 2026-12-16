import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the E-Bron website and mobile app collect, use and protect personal data.",
  alternates: { canonical: "/privacy", languages: { az: "/mexfilik", en: "/privacy" } },
};

const mail = <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <>
        <p>
          This policy applies to the <b>e-bron.az</b> website and the <b>E-Bron</b> mobile app for iOS and Android
          (together, the “Service”). The Service is operated by {legal.operator} (“we”), the controller of your personal
          data.
        </p>
        <p>
          We process personal data in accordance with the Law of the Republic of Azerbaijan “On Personal Data”. By using
          the Service you agree to the processing described in this policy.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    body: (
      <>
        <h3>Customers</h3>
        <ul>
          <li>
            <b>Account data:</b> name, phone number and, optionally, email address and profile photo.
          </li>
          <li>
            <b>Bookings:</b> the salon, specialist, service, date and time you choose, your notes, cancellations and
            changes.
          </li>
          <li>
            <b>Reviews:</b> ratings and comments you leave for salons.
          </li>
          <li>
            <b>Location:</b> only with your permission, to show salons near you (see section 5).
          </li>
        </ul>
        <h3>Businesses (barbershops and salons)</h3>
        <ul>
          <li>Business name, type, address and map location, opening hours, services, prices and photos.</li>
          <li>Contact person’s name, phone number and email; specialists’ names and schedules.</li>
          <li>
            Billing data for paid plans. Payments are processed by a licensed payment provider; we do not store card
            numbers.
          </li>
        </ul>
        <h3>Collected automatically</h3>
        <ul>
          <li>Device model, operating system, app version, language and IP address.</li>
          <li>A device token used to send push notifications.</li>
          <li>Diagnostics and crash reports.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use data",
    body: (
      <>
        <ul>
          <li>To create your account and verify your phone number.</li>
          <li>To pass your booking to the salon and send confirmations, reminders and changes (SMS and push).</li>
          <li>To show nearby salons and available time slots.</li>
          <li>To give businesses booking, calendar and client-management tools.</li>
          <li>To answer support requests.</li>
          <li>To keep the Service secure and prevent abuse and fraud.</li>
          <li>To improve the Service using aggregated statistics.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>
          We process data based on your consent, the performance of our contract with you (the terms of use), our
          legitimate interests, or our legal obligations.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    body: (
      <>
        <p>
          <b>We do not sell your personal data</b> and we do not track you across other companies’ apps or websites for
          advertising.
        </p>
        <ul>
          <li>
            <b>The salon you book with</b> sees your name, phone number, booking details and note.
          </li>
          <li>
            <b>Service providers</b> for hosting and databases, SMS delivery, push notifications (Apple and Google), maps,
            error monitoring and payments. They process data only on our behalf and on our instructions.
          </li>
          <li>
            <b>Public authorities</b>, only when required by law.
          </li>
          <li>
            <b>Business transfers</b>, in a merger or sale, under the same privacy commitments.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "location",
    title: "Location data",
    body: (
      <>
        <p>
          We use your location only with your permission, only while the app is open, and only to show salons near you.
          We do not keep a history of your location.
        </p>
        <p>You can withdraw the permission at any time in your device settings; the Service keeps working.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <ul>
        <li>Account data is kept while your account is active.</li>
        <li>After you delete your account, your data is deleted or anonymised within 30 days.</li>
        <li>Data is fully removed from backups within 90 days.</li>
        <li>Payment and invoice records are kept for as long as tax and accounting law requires.</li>
      </ul>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        Data is encrypted in transit (TLS), server access is restricted, and only staff who need it for their work can
        access it. No system is perfectly secure, but we take reasonable technical and organisational measures to protect
        your data.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>access the data we hold about you and get a copy;</li>
          <li>ask us to correct inaccurate or incomplete data;</li>
          <li>ask us to delete your data;</li>
          <li>withdraw your consent and object to processing;</li>
          <li>opt out of marketing notifications.</li>
        </ul>
        <p>
          Send a request from the app settings or by email to {mail}. We respond within the period set by law, usually
          within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "account-deletion",
    title: "Deleting your account",
    body: (
      <>
        <p>You can delete your account and its data at any time:</p>
        <ol>
          <li>
            <b>In the app:</b> Profile → Settings → Delete account.
          </li>
          <li>
            <b>By email:</b> write to {mail} with the subject “Account deletion” and the phone number linked to your
            account.
          </li>
        </ol>
        <p>
          Deleting your account removes your profile, booking history, reviews and device tokens. Records we must keep by
          law (such as payment documents) are kept only until that period ends. To delete a business account, contact{" "}
          {mail}.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        The Service is not intended for anyone under {legal.minAge}, and we do not knowingly collect their data. If we
        learn that we have, we delete it.
      </p>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers",
    body: (
      <p>
        Some of our service providers may store data on servers outside Azerbaijan. In that case we make sure the data is
        protected as required by law and to the standard of this policy.
      </p>
    ),
  },
  {
    id: "website",
    title: "Website and cookies",
    body: (
      <p>
        e-bron.az does not use advertising cookies. Your browser stores only the settings the site needs to work (such as
        light/dark mode). When a map is shown, map tiles are loaded from the map provider’s servers, which receive your IP
        address.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. We will tell you about significant changes in the app or by email
        in advance. The date at the top of this page shows the latest update.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        For privacy questions: {mail}, Baku, Azerbaijan. Azerbaijani version:{" "}
        <Link href="/mexfilik">Məxfilik siyasəti</Link>.
      </p>
    ),
  },
];

export default function PrivacyEnPage() {
  return (
    <LegalPage
      lang="en"
      eyebrow="Legal"
      title="Privacy Policy"
      updated={`Last updated: ${legal.updatedEn}`}
      intro={
        <p>
          Thank you for trusting E-Bron. This page explains in plain language what data we collect in the website and
          mobile app, why we use it, and how you can control it.
        </p>
      }
      sections={sections}
      tocLabel="Contents"
      alternate={{ href: "/mexfilik", label: "Azərbaycanca" }}
    />
  );
}
