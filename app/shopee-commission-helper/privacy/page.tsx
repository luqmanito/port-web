import type { Metadata } from "next";
import Link from "next/link";
import { HiExclamation } from "react-icons/hi";
import { DocumentHero, ExtensionShell } from "@/components/shopee-helper/shell";
import { productConfig } from "@/components/shopee-helper/product-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Shopee Affiliate Commission Helper",
  description:
    "How Shopee Affiliate Commission Helper handles authentication-cookie data and sends it to your local calculator.",
  openGraph: {
    title: "Privacy Policy | Shopee Affiliate Commission Helper",
    description:
      "Plain-language information about consent, localhost transmission, data use, and user controls.",
    type: "article",
  },
};

export default function PrivacyPage() {
  return (
    <ExtensionShell>
      <main>
        <DocumentHero
          eyebrow={`Effective ${productConfig.effectiveDate} · Updated ${productConfig.lastUpdated}`}
          title="Privacy, without vague language."
          description="This policy explains when the extension handles your Shopee authentication cookie, why it needs it, and exactly where it sends it."
        />
        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
          <PolicySection title="Who operates the extension">
            {productConfig.name} is operated by{" "}
            <strong>{productConfig.developer}</strong>. You can contact the
            developer at{" "}
            <ContactLink>{productConfig.supportEmail}</ContactLink> or visit the{" "}
            <Link className="font-bold text-[#d94427] underline" href="/">
              developer portfolio
            </Link>
            .
          </PolicySection>

          <PolicySection title="The extension’s single purpose">
            The extension connects your authenticated Shopee Affiliate
            conversion-report session to a commission calculator running
            locally on your computer. Data handled by the extension is used
            only to provide that disclosed purpose. It is not used for
            advertising, tracking, profiling, sale, or any unrelated purpose.
          </PolicySection>

          <PolicySection title="Data handled">
            The extension handles your{" "}
            <strong>Shopee authentication cookie</strong> and the context of the
            relevant Shopee Affiliate conversion-report API request needed to
            identify and capture that cookie. An authentication cookie is
            sensitive because it represents your signed-in session. The
            extension does not ask you to type your Shopee password.
          </PolicySection>

          <PolicySection title="How collection happens">
            First, you start the local calculator and open Shopee
            Affiliate&apos;s Conversion Report while signed in. The extension
            displays a clear disclosure. It reads the authentication cookie
            attached to the relevant conversion-report API request only after
            you explicitly click <strong>“Allow and Capture.”</strong> If you
            do not consent, do not click that button; the capture should not
            occur.
          </PolicySection>

          <PolicySection title="Why the cookie is needed">
            The local calculator uses the authenticated session to retrieve the
            Shopee commission-report information needed for the calculations
            you request. Use of the cookie is limited to enabling those
            user-requested report calculations.
          </PolicySection>

          <PolicySection title="Where data is transmitted">
            The extension sends the captured cookie only to{" "}
            <Code>{productConfig.localCookieEndpoint}</Code>. The address{" "}
            <Code>127.0.0.1</Code> refers to your own computer. The extension
            does not send the cookie to the developer, advertising platforms,
            analytics services, or other third parties.
          </PolicySection>

          <section className="my-8 rounded-[24px] border border-[#d9952b]/30 bg-[#fff8e7] p-6">
            <div className="flex gap-4">
              <HiExclamation className="mt-1 shrink-0 text-2xl text-[#b36a00]" />
              <div>
                <h2 className="text-xl font-extrabold">
                  Confirmation required before publication
                </h2>
                <p className="mt-3 leading-7 text-[#765d54]">
                  The local calculator&apos;s storage behavior has not been
                  confirmed. Before publishing this policy, the developer must
                  confirm:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#765d54]">
                  <li>Whether the local calculator stores the cookie.</li>
                  <li>
                    If stored, the exact file, database, or operating-system
                    location.
                  </li>
                  <li>The retention period or event that removes it.</li>
                  <li>
                    The exact steps a user follows to delete it from the local
                    calculator.
                  </li>
                </ul>
                <p className="mt-4 text-sm font-bold text-[#875300]">
                  Do not publish this policy until these details replace this
                  notice.
                </p>
              </div>
            </div>
          </section>

          <PolicySection title="Data sharing">
            Authentication-cookie data is not sold, rented, or shared with the
            extension developer, advertising services, analytics providers,
            data brokers, or other third parties. It is transmitted only to the
            local calculator endpoint described above.
          </PolicySection>

          <PolicySection title="Security practices">
            Localhost transmission keeps the cookie on the user&apos;s device
            rather than sending it to a developer-operated server. However, an
            authentication cookie remains sensitive. Do not copy, email,
            publish, or share it. Use the extension only on a trusted device,
            keep the local calculator software under your control, and remove
            access if you suspect exposure. No claim about encryption or secure
            storage is made here because those implementation details have not
            been verified.
          </PolicySection>

          <PolicySection title="Your controls and deletion">
            You choose whether to allow each capture through the disclosed
            consent action. You can stop future access by removing the
            extension from Chrome. You should also delete the cookie from the
            local calculator; the exact deletion steps must be added after the
            local calculator&apos;s storage behavior is confirmed. You may also
            sign out of Shopee and clear Shopee site cookies through Chrome to
            invalidate or remove browser session data.
          </PolicySection>

          <PolicySection title="Children’s privacy">
            This extension is a utility for Shopee Affiliate users and is not
            directed to children. The developer does not knowingly use it to
            collect personal information from children.
          </PolicySection>

          <PolicySection title="Changes to this policy">
            If data handling changes, this page will be updated before the
            change is introduced. The effective and last-updated dates at the
            top will be revised. Material changes should also be disclosed in
            the extension interface or release notes so users can review them
            before consenting again.
          </PolicySection>

          <PolicySection title="Contact">
            Privacy and support questions can be sent to{" "}
            <ContactLink>{productConfig.supportEmail}</ContactLink>.
          </PolicySection>

          <p className="mt-10 text-xs leading-5 text-[#8d6f64]">
            {productConfig.name} is not affiliated with, endorsed by, or
            officially connected to Shopee.
          </p>
        </article>
      </main>
    </ExtensionShell>
  );
}

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#241b18]/10 py-8 first:pt-0 last:border-0">
      <h2 className="text-xl font-extrabold tracking-[-0.02em]">{title}</h2>
      <div className="mt-3 leading-7 text-[#765d54]">{children}</div>
    </section>
  );
}

function ContactLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="break-all font-bold text-[#d94427] underline decoration-[#ee4d2d]/30 underline-offset-4"
      href={`mailto:${productConfig.supportEmail}`}
    >
      {children}
    </a>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="break-all rounded bg-[#f5e8e1] px-1.5 py-0.5 text-sm text-[#7e3526]">
      {children}
    </code>
  );
}
