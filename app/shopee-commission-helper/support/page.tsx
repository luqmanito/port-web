import type { Metadata } from "next";
import {
  HiExclamation,
  HiOutlineDesktopComputer,
  HiOutlineMail,
  HiOutlineTrash,
} from "react-icons/hi";
import { DocumentHero, ExtensionShell } from "@/components/shopee-helper/shell";
import { productConfig } from "@/components/shopee-helper/product-config";

export const metadata: Metadata = {
  title: "Support | Shopee Affiliate Commission Helper",
  description:
    "Setup, localhost troubleshooting, removal, and support for Shopee Affiliate Commission Helper.",
  openGraph: {
    title: "Support | Shopee Affiliate Commission Helper",
    description:
      "Setup and troubleshooting for the extension and its local commission calculator.",
    type: "website",
  },
};

export default function SupportPage() {
  return (
    <ExtensionShell>
      <main>
        <DocumentHero
          eyebrow="Support"
          title="Set up the local connection."
          description="The extension depends on a calculator running on your computer. Work through these checks in order, then contact support if the connection still fails."
        />
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: HiOutlineDesktopComputer,
                title: "Start locally",
                copy: `Run the calculator and open ${productConfig.localCalculatorUrl} before capturing.`,
              },
              {
                icon: HiExclamation,
                title: "Consent deliberately",
                copy: "Review the disclosure and click “Allow and Capture” only when you are ready.",
              },
              {
                icon: HiOutlineMail,
                title: "Ask for help",
                copy: "Share error text and browser details, but never send your authentication cookie.",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <article
                key={title}
                className="rounded-[22px] border border-[#241b18]/10 bg-white p-6"
              >
                <Icon className="text-2xl text-[#ee4d2d]" />
                <h2 className="mt-5 font-extrabold">{title}</h2>
                <p className="mt-2 break-words text-sm leading-6 text-[#765d54]">
                  {copy}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_.72fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ee4d2d]">
                Setup and troubleshooting
              </p>
              <div className="mt-5 divide-y divide-[#241b18]/10 border-y border-[#241b18]/10">
                <Faq
                  question="How do I set it up?"
                  answer={
                    <>
                      Start the local calculator and confirm{" "}
                      <Code>{productConfig.localCalculatorUrl}</Code> opens.
                      Install and enable the extension. Sign in to Shopee
                      Affiliate, open the Conversion Report, review the
                      disclosure, then click “Allow and Capture.”
                    </>
                  }
                />
                <Faq
                  question="The local server cannot be reached"
                  answer={
                    <>
                      Confirm the calculator process is still running and that{" "}
                      <Code>{productConfig.localCalculatorUrl}</Code> opens in
                      the same browser. Check whether another program is using
                      port 5000. Restart the calculator, then reload the Shopee
                      report page and try again.
                    </>
                  }
                />
                <Faq
                  question="No conversion-report request was captured"
                  answer="Make sure you are signed in, are on the Conversion Report page, and have explicitly clicked “Allow and Capture.” Reload or change the report date range to trigger a new report request."
                />
                <Faq
                  question="The calculator reports an expired session"
                  answer="Sign out of Shopee Affiliate, sign in again, reopen the Conversion Report, and repeat the consent and capture step. Never send the cookie to support."
                />
                <Faq
                  question="How do I remove access?"
                  answer="Remove the extension from Chrome to prevent future capture. Sign out of Shopee and clear Shopee site cookies if you need to invalidate the browser session. You must also delete any cookie retained by the local calculator."
                />
              </div>

              <div className="mt-8 rounded-[22px] border border-[#d9952b]/30 bg-[#fff8e7] p-6">
                <div className="flex gap-4">
                  <HiOutlineTrash className="mt-1 shrink-0 text-2xl text-[#b36a00]" />
                  <div>
                    <h2 className="font-extrabold">
                      Local deletion steps need confirmation
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#765d54]">
                      The calculator&apos;s storage location and retention
                      behavior have not been provided. Add the exact file,
                      database, or in-app deletion steps here before
                      publication. No unverified deletion behavior is claimed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="h-fit rounded-[28px] bg-[#241b18] p-7 text-white sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ee856f]">
                Contact support
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-[-0.035em]">
                Tell us what happened.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#cbbcb5]">
                Include your Chrome version, calculator version, exact error,
                and steps to reproduce. A screenshot is helpful, but remove any
                cookie or account information first.
              </p>
              <div className="mt-5 rounded-xl border border-[#ee856f]/25 bg-[#ee4d2d]/10 p-3 text-xs leading-5 text-[#f2c4ba]">
                Never email your Shopee authentication cookie, password, or
                payment information.
              </div>
              <a
                href={`mailto:${productConfig.supportEmail}?subject=Shopee%20Affiliate%20Commission%20Helper%20support`}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ee4d2d] px-5 py-3.5 text-sm font-extrabold transition hover:bg-[#ff5d3c]"
              >
                <HiOutlineMail className="text-lg" />
                Email support
              </a>
              <p className="mt-4 break-all text-center text-xs text-[#8f7e76]">
                {productConfig.supportEmail}
              </p>
            </aside>
          </div>
        </section>
      </main>
    </ExtensionShell>
  );
}

function Faq({
  question,
  answer,
}: {
  question: string;
  answer: React.ReactNode;
}) {
  return (
    <section className="py-6">
      <h2 className="font-extrabold tracking-[-0.01em]">{question}</h2>
      <div className="mt-3 text-sm leading-6 text-[#765d54]">{answer}</div>
    </section>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="break-all rounded bg-[#f5e8e1] px-1.5 py-0.5 text-xs text-[#7e3526]">
      {children}
    </code>
  );
}
