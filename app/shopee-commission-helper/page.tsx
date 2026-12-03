import type { Metadata } from "next";
import Link from "next/link";
import {
  HiArrowRight,
  HiCheck,
  HiExclamation,
  HiOutlineDesktopComputer,
  HiOutlineKey,
  HiOutlineLockClosed,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { ExtensionShell } from "@/components/shopee-helper/shell";
import { productConfig } from "@/components/shopee-helper/product-config";

export const metadata: Metadata = {
  title: "Shopee Affiliate Commission Helper",
  description:
    "Connect your Shopee Affiliate conversion-report session to a commission calculator running locally on your computer.",
  openGraph: {
    title: "Shopee Affiliate Commission Helper",
    description:
      "A privacy-focused bridge between Shopee Affiliate reports and your local commission calculator.",
    type: "website",
  },
};

const base = "/shopee-commission-helper";

export default function ShopeeCommissionHelperPage() {
  return (
    <ExtensionShell>
      <main>
        <section className="overflow-hidden bg-[radial-gradient(circle_at_15%_0%,#ffe4d7_0,transparent_32%),radial-gradient(circle_at_90%_65%,#ffeadd_0,transparent_28%)]">
          <div className="mx-auto grid min-h-[660px] max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ee4d2d]/20 bg-white px-3 py-2 text-xs font-bold text-[#a73923] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#16845b]" />
                Local calculator connection
              </div>
              <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[.98] tracking-[-0.06em] sm:text-7xl">
                Your affiliate report,{" "}
                <span className="text-[#ee4d2d]">your local calculator.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#765d54]">
                {productConfig.name} lets you explicitly connect your Shopee
                Affiliate conversion-report session to commission-calculation
                software running only on your own computer.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#setup"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#ee4d2d] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_30px_-12px_#ee4d2d] transition hover:-translate-y-0.5 hover:bg-[#d94427]"
                >
                  View setup steps
                  <HiArrowRight className="transition group-hover:translate-x-1" />
                </a>
                <Link
                  href={`${base}/privacy`}
                  className="inline-flex items-center justify-center rounded-full border border-[#241b18]/15 bg-white px-6 py-3.5 text-sm font-extrabold transition hover:border-[#ee4d2d]/40"
                >
                  Read privacy policy
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#765d54]">
                {[
                  "Explicit consent required",
                  "Localhost only",
                  "No ads or profiling",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <HiCheck className="text-[#16845b]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-[#241b18]/10 bg-white p-6 shadow-[0_35px_80px_-25px_rgba(82,44,31,.3)] sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ee4d2d]">
                Connection flow
              </p>
              <div className="mt-6 space-y-3">
                <FlowRow
                  number="1"
                  title="Shopee Affiliate"
                  detail="You open the Conversion Report"
                />
                <div className="ml-5 h-5 border-l-2 border-dashed border-[#ee4d2d]/30" />
                <FlowRow
                  number="2"
                  title="Allow and Capture"
                  detail="You review the disclosure and consent"
                />
                <div className="ml-5 h-5 border-l-2 border-dashed border-[#ee4d2d]/30" />
                <FlowRow
                  number="3"
                  title="127.0.0.1:5000"
                  detail="The cookie goes to your local calculator"
                />
              </div>
              <div className="mt-6 rounded-2xl bg-[#f1faf6] p-4 text-sm leading-6 text-[#23654d]">
                <HiOutlineShieldCheck className="mb-2 text-2xl" />
                The cookie is not sent to the extension developer, advertisers,
                analytics providers, or other third parties.
              </div>
            </div>
          </div>
        </section>

        <section id="setup" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-20 sm:px-8 sm:py-24">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ee4d2d]">
            Install and use
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.045em] sm:text-5xl">
            Start locally, then connect deliberately.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Install the extension",
                copy: "Install the provided extension package in Chrome. This page does not claim Chrome Web Store approval.",
              },
              {
                title: "Start the calculator",
                copy: (
                  <>
                    Run the calculator, then confirm{" "}
                    <Code>{productConfig.localCalculatorUrl}</Code> opens on
                    your computer.
                  </>
                ),
              },
              {
                title: "Open Conversion Report",
                copy: (
                  <>
                    Log in to Shopee Affiliate and open the{" "}
                    <a
                      className="font-bold text-[#d94427] underline"
                      href={productConfig.conversionReportUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Conversion Report
                    </a>
                    .
                  </>
                ),
              },
              {
                title: "Review the disclosure",
                copy: "Read what the extension will capture and where it will send it. Nothing is captured before this step.",
              },
              {
                title: "Choose Allow and Capture",
                copy: "Click only if you consent. The extension reads the authentication cookie attached to the relevant conversion-report API request.",
              },
              {
                title: "Calculate locally",
                copy: "The cookie is sent to the calculator on 127.0.0.1, which uses it to retrieve the commission-report information you requested.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className="rounded-[22px] border border-[#241b18]/10 bg-white p-6"
              >
                <span className="text-xs font-black text-[#ee4d2d]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#765d54]">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[#241b18]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ee4d2d]">
                  Privacy and permissions
                </p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.045em]">
                  Sensitive access, narrowly used.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: HiOutlineKey,
                    title: "Authentication cookie",
                    copy: "The extension handles the cookie attached to the relevant Shopee Affiliate API request. This is sensitive authentication information.",
                  },
                  {
                    icon: HiOutlineDesktopComputer,
                    title: "Localhost access",
                    copy: `It needs to communicate with ${productConfig.localCookieEndpoint}, which points back to software on your device.`,
                  },
                  {
                    icon: HiOutlineLockClosed,
                    title: "Single purpose",
                    copy: "The data is used only to connect the report session and perform the commission calculations you request.",
                  },
                  {
                    icon: HiOutlineShieldCheck,
                    title: "No tracking",
                    copy: "It is not used for advertising, tracking, profiling, sale, or unrelated purposes.",
                  },
                ].map(({ icon: Icon, title, copy }) => (
                  <article key={title} className="rounded-2xl bg-[#fffaf6] p-6">
                    <Icon className="text-2xl text-[#ee4d2d]" />
                    <h3 className="mt-5 font-extrabold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#765d54]">
                      {copy}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="rounded-[28px] border border-[#d9952b]/30 bg-[#fff8e7] p-6 sm:p-8">
            <div className="flex gap-4">
              <HiExclamation className="mt-1 shrink-0 text-2xl text-[#b36a00]" />
              <div>
                <h2 className="text-xl font-extrabold">Protect your session</h2>
                <p className="mt-3 max-w-3xl leading-7 text-[#765d54]">
                  Never paste, email, publish, or share your Shopee
                  authentication cookie. Anyone who obtains it may be able to
                  access your account session. Use this extension only on a
                  computer you trust, and revoke access if you believe the
                  cookie has been exposed.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-6 rounded-[28px] bg-[#241b18] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-black">Need help?</h2>
              <p className="mt-2 text-sm text-[#cbbcb5]">
                Contact{" "}
                <a
                  className="underline"
                  href={`mailto:${productConfig.supportEmail}`}
                >
                  {productConfig.supportEmail}
                </a>{" "}
                or visit the support guide.
              </p>
            </div>
            <Link
              href={`${base}/support`}
              className="inline-flex shrink-0 justify-center rounded-full bg-[#ee4d2d] px-6 py-3 text-sm font-extrabold"
            >
              Open support
            </Link>
          </div>
          <p className="mt-8 text-center text-xs leading-5 text-[#8d6f64]">
            {productConfig.name} is an independent tool and is not affiliated
            with, endorsed by, or officially connected to Shopee.
          </p>
        </section>
      </main>
    </ExtensionShell>
  );
}

function FlowRow({
  number,
  title,
  detail,
}: {
  number: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0e9] text-sm font-black text-[#ee4d2d]">
        {number}
      </span>
      <div>
        <p className="font-extrabold">{title}</p>
        <p className="text-xs text-[#8d6f64]">{detail}</p>
      </div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="break-all rounded bg-[#f5e8e1] px-1.5 py-0.5 text-xs text-[#7e3526]">
      {children}
    </code>
  );
}
