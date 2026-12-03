import Link from "next/link";
import React from "react";
import ShopeeHelperIcon from "./shopee-icon";
import { productConfig } from "./product-config";

const base = "/shopee-commission-helper";

export function ExtensionNav() {
  return (
    <header className="border-b border-[#241b18]/10 bg-[#fffaf6]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={base} className="flex items-center gap-3">
          <ShopeeHelperIcon className="h-10 w-10" />
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-[-0.02em] text-[#241b18]">
              Shopee Affiliate
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8d6f64]">
              Commission Helper
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold text-[#765d54] sm:gap-3">
          <Link
            href={`${base}/privacy`}
            className="rounded-full px-3 py-2 transition hover:bg-[#f5eae3] hover:text-[#241b18]"
          >
            Privacy
          </Link>
          <Link
            href={`${base}/support`}
            className="rounded-full bg-[#241b18] px-4 py-2.5 text-white transition hover:-translate-y-0.5 hover:bg-[#ee4d2d]"
          >
            Support
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function ExtensionFooter() {
  return (
    <footer className="border-t border-[#241b18]/10 bg-[#241b18] text-[#e8dcd5]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Link href={base} className="flex items-center gap-3 text-white">
            <ShopeeHelperIcon className="h-9 w-9" />
            <span className="font-bold">{productConfig.name}</span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#bdaea7]">
            Connect your Shopee Affiliate conversion-report session to a
            commission calculator running locally on your computer.
          </p>
        </div>
        <div className="flex gap-5 text-sm font-medium">
          <Link className="hover:text-white" href={`${base}/privacy`}>
            Privacy
          </Link>
          <Link className="hover:text-white" href={`${base}/support`}>
            Support
          </Link>
          <a
            className="hover:text-white"
            href={`mailto:${productConfig.supportEmail}`}
          >
            Email
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-[#8f7e76]">
        © 2026 {productConfig.developer}. Not affiliated with, endorsed by, or
        officially connected to Shopee.
      </div>
    </footer>
  );
}

export function ExtensionShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mt-28 min-h-screen bg-[#fffaf6] text-[#241b18] sm:-mt-36">
      <ExtensionNav />
      {children}
      <ExtensionFooter />
    </div>
  );
}

export function DocumentHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-[#241b18]/10 bg-[radial-gradient(circle_at_85%_0%,#ffd8c8_0,transparent_35%)]">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ee4d2d]">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-[-0.045em] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#765d54] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
