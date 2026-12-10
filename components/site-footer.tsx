import Link from "next/link";
import { ArrowUpRight, Code2, Network, Palette } from "lucide-react";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const links = [
    { label: "GitHub", href: siteConfig.socialLinks.github, icon: Code2 },
    { label: "LinkedIn", href: siteConfig.socialLinks.linkedin, icon: Network },
    { label: "Behance", href: siteConfig.socialLinks.behance, icon: Palette },
    { label: "Dribbble", href: siteConfig.socialLinks.dribbble, icon: Palette },
  ].filter((link) => link.href);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="footer-brand">{siteConfig.name}<span>.</span></Link>
          <p className="footer-note">Built with intention. Designed to make an impact.</p>
        </div>
        <div className="footer-right">
          <div className="footer-links">
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon size={17} />
              </a>
            ))}
            <Link href="/contact" aria-label="Contact"><ArrowUpRight size={17} /></Link>
          </div>
          <p className="footer-note">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
