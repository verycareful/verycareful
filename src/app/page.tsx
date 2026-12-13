"use client";

import { useIsMobile } from "@/lib/useIsMobile";
import DesktopSite from "@/components/DesktopSite";
import MobileSite from "@/components/mobile/MobileSite";

// The static export holds the desktop site, so the page has its content
// before any script runs. Below the mobile breakpoint, globals.css hides it
// while scripts are on, until the mobile site takes its place.
export default function Home() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileSite />;
  return (
    <div className="site-desktop">
      <DesktopSite />
    </div>
  );
}
