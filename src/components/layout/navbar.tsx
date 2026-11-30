import Link from "next/link";
import Image from "next/image";
import signatureLogo from "../../../public/images/minuka-signature-logo.png";
import { Suspense } from "react";
import { ContentContainer } from "@/components/ui/content-container";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { NavigationLinks } from "@/components/layout/navigation-links";
import { navigation } from "@/content/navigation";
import { profile } from "@/content/profile";

/** Preserve links in the static shell while future dynamic params resolve. */
function NavigationFallback() {
  return (
    <nav aria-label="Main navigation" className="desktop-navigation">
      <ul className="flex items-center gap-7 xl:gap-9">
        {navigation.map(({ href, label }) => (
          <li key={href}><Link href={href} className="nav-link">{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function Navbar() {
  return (
    <header data-hero-navigation="" className="site-navbar">
      <ContentContainer className="navbar-inner">
        <Link href="/" aria-label={`${profile.name} — home`} className="navbar-signature">
          <Image
            src={signatureLogo}
            alt="Minuka Dinsitha Signature Logo"
            width={180}
            height={40}
            sizes="(max-width: 639px) 140px, (max-width: 1023px) 160px, 180px"
            loading="eager"
            className="navbar-signature-image"
          />
        </Link>
        <Suspense fallback={<NavigationFallback />}>
          <nav aria-label="Main navigation" className="desktop-navigation">
            <NavigationLinks />
          </nav>
        </Suspense>
        <div className="navbar-actions">
          <MobileNavigation />
        </div>
      </ContentContainer>
    </header>
  );
}
