import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Brand & Experiential Marketer"
          navItems={[
            {
              name: "Overview",
              href: "#hero"
            },
            {
              name: "Expo Stalls",
              href: "#gallery"
            },
            {
              name: "How I Work",
              href: "#process"
            },
            {
              name: "Credentials",
              href: "#pricing"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "Contact",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Brand & Experiential Marketer"
          links={[
            {
              text: "How I work",
              href: "#process"
            },
            {
              text: "Questions",
              href: "#faq"
            },
            {
              text: "Contact",
              href: "#contact"
            }
          ]}
          tagline="Big ideas, built to be walked into."
          copyright="© 2026. All rights reserved."
        />
      </footer>
    </div>
  );
}
