import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/primitives";
import { site } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How OrionTrustLabs handles contact inquiries, partnership requests, career applications, and Insights subscriptions submitted through this website.",
  path: "/privacy",
});

export const ensureStatic = "navigation";

export default function PrivacyPage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="h-page mt-4">Privacy Policy</h1>
      <div className="mt-6 max-w-[72ch]">
        <div className="prose-article mt-8">
          <p>
            This policy describes how {site.name} processes personal information
            submitted through this website. It is written with the Swiss Federal Act on Data Protection (FADP) in mind, and
            with the EU and UK General Data Protection Regulation where those regimes apply to a visitor.
          </p>

          <h2>Who is responsible</h2>
          <p>
            {site.name} is responsible for the personal information collected through this website.
            For privacy questions or requests, use our <Link href="/contact">contact form</Link>.
            {site.email && ` You can also write to ${site.email}.`}
          </p>

          <h2>What we collect</h2>
          <p>We collect form submissions and technical information. Page analytics runs automatically.</p>
          <ul>
            <li>
              <strong>Contact inquiries.</strong> Name, work email, company, job title, company website, inquiry category, and
              message.
            </li>
            <li>
              <strong>Partnership inquiries.</strong> Name, work email, organization, role, website, collaboration area,
              relevant experience, and message.
            </li>
            <li>
              <strong>Career expressions of interest.</strong> Name, email, phone number if you provide one, country, area of
              interest, LinkedIn and GitHub URLs if you provide them, years of experience, any additional note, and the CV
              file you upload.
            </li>
            <li>
              <strong>Insights subscriptions.</strong> Email address, and the page on which the subscription was submitted.
            </li>
            <li>We automatically record each public page URL without query parameters or fragments, the visit time, operating system, browser version, device type, language and time zone in Supabase to understand site usage. We do not store IP addresses in these records. Administrators may add private notes and profile links to group related visits.</li>
          </ul>
          <p>
            We do not ask for account passwords, private keys, or special-category data. Please do not include them. We do
            not operate a user account system on this website.
          </p>
          <p>
            Submission time is stored with each record. We do not write your IP address into the inquiry tables. A short-lived,
            in-memory rate limit may use the network address of a request to slow repeated submissions. That value is not
            kept as a database record. Our hosting provider may still log connection data as part of operating the site.
          </p>

          <h2>Why we process it</h2>
          <p>
            Contact and partnership messages are processed to read and reply to the inquiry, and to keep a record of the
            conversation. The basis is your consent, given by the checkbox on the form, and our legitimate interest in
            responding to people who write to us. Career information, including the CV, is processed to consider an
            expression of interest. That processing is a step you request before any contract of employment exists. There
            are no open vacancies merely because the form is available. An Insights subscription is processed to record
            that you asked to receive new engineering notes. The basis is your consent. The address is not used for
            promotional mail, and it is not sold.
          </p>
          <p>We do not sell personal information. We do not use it for advertising, and we do not make automated decisions that produce legal effects.</p>

          <h2>Uploaded CVs</h2>
          <p>
            CV files are stored in a private storage bucket operated through Supabase. The bucket is not public. The site
            does not generate public links to those files. Access is limited to server-side credentials used by the company
            to review applications. Accepted types are PDF, DOC, and DOCX, with a maximum size of 4 MB. Files that fail
            type or content checks are rejected and not stored.
          </p>

          <h2>Processors</h2>
          <p>
            Vercel hosts this website and may process connection logs. We use Supabase to store form submissions
            and uploaded CVs, as well as page analytics.
          </p>
          <p>
            These providers may process information outside your country. For details about processing locations
            and transfer safeguards, please <Link href="/contact">contact us</Link>.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We aim to keep contact and partnership inquiries for up to 24
            months after the last meaningful exchange, career applications for up to 12 months, and Insights subscriptions
            until you ask us to remove the address, unless a legal duty requires a longer period. If a collaboration or
            employment discussion becomes a contract, later retention follows that relationship and is outside this website
            policy.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your
            information, to object to or restrict certain processing, and to withdraw consent. Withdrawing consent does not
            affect processing that already happened. You may also complain to the Swiss Federal Data Protection and
            Information Commissioner (FDPIC), or to a supervisory authority in the EEA or the UK if their rules apply.
          </p>
          <p>To use these rights, send a request through the contact form and state that it is a privacy request. We may need to confirm that the request comes from you.</p>

          <h2>Security</h2>
          <p>
            Submissions are sent over HTTPS and written from the server, not from the browser, using a credential that is
            not shipped to the client. Database row-level security is enabled and public roles are not granted access to
            the tables. These measures reduce risk. They do not make a guarantee of absolute security.
          </p>

          <h2>Children</h2>
          <p>The site is aimed at professional audiences. It is not directed at children, and we do not knowingly collect their information.</p>

          <h2>Changes</h2>
          <p>
            If this policy changes in a material way, the updated text will be published on this page.
            Where the law requires fresh consent, we will ask for it.
          </p>
        </div>
      </div>
    </Container>
  );
}
