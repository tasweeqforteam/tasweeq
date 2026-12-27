"use client";

import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { useLanguage } from "@/components/Providers";

export default function MiniFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line bg-paper py-8">
      <div className="container-editorial flex items-center justify-between">
        <Link href="/" className="text-ink">
          <Logo />
        </Link>
        <Link href="/packages" className="link-reveal text-xs text-gray-1 hover:text-ink">
          {t.nav.packages}
        </Link>
        <span className="text-xs text-gray-2" dir="ltr">
          &copy; 2022 TASWEEQ
        </span>
      </div>
    </footer>
  );
}
