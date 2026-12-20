import type { Metadata } from "next";
import { Barlow, Geist, Geist_Mono, Lato } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// PrologMobile's typefaces, used by the light theme.
const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const lato = Lato({ variable: "--font-lato", subsets: ["latin"], weight: ["300", "400", "700"] });

export const metadata: Metadata = {
  title: "Inventory Aggregation",
  description: "Inventory aggregated by category, served by a .NET 10 API on Azure App Service",
};

// Runs before the first paint so the page never flashes the wrong theme: ?theme=light|dark in the URL
// (for sharing a link in one theme), else the saved choice, else the system preference.
const themeBootstrap = `(function(){var t=new URLSearchParams(location.search).get("theme");if(t!=="light"&&t!=="dark"){try{t=localStorage.getItem("theme")}catch(e){}}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [geistSans.variable, geistMono.variable, barlow.variable, lato.variable].join(" ");
  return (
    <html lang="en" className={fonts + " h-full antialiased"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="min-h-full">
        <Theme accentColor="grass" grayColor="slate" radius="large" panelBackground="translucent" hasBackground={false}>
          {children}
        </Theme>
      </body>
    </html>
  );
}
