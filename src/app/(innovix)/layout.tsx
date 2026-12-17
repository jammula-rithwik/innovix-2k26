import { MobileDock, SiteChrome, SiteFooter } from "@/components/sites/innovix/site-chrome";

export default function InnovixLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="inx-root flex min-h-svh flex-col">
      <SiteChrome />
      {children}
      <SiteFooter />
      <MobileDock />
    </div>
  );
}
