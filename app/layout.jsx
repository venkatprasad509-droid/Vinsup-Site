// Site-wide styles. The order matters: later files override earlier ones.
import "../src/styles/Navbar.css";
import "../src/components/Loader.css";
import "../src/components/QuickEnquiry.css";
import "../src/components/HomePopupModal.css";
import "../src/styles/Home.css";
import "../src/components/MarketingAlerts.css";
import "../src/components/SocialExpand.css";
import "../src/index.css";

import { Inter } from "next/font/google";
import SiteShell from "../src/components/SiteShell";
import { guideMenu } from "../src/data/guides";
import { SITE_URL } from "../src/data/seo";
import { trackingScript } from "../src/lib/headScripts";

// The one font of the whole site, served from our own domain (all weights in one file).
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: "Vinsup Skill Academy" }],
  robots: "index, follow, max-image-preview:large",
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Coimbatore",
    "geo.position": "11.036361;76.97409",
    ICBM: "11.036361, 76.97409",
  },
};

const gtmFrame = (id) =>
  `<iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: trackingScript }} />
        <link rel="dns-prefetch" href="https://script.google.com" />
      </head>
      <body>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              gtmFrame("GTM-KTHG586H") +
              gtmFrame("GTM-P8XLGSBW") +
              '<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=1508499646996174&ev=PageView&noscript=1">',
          }}
        />
        <div id="root">
          <SiteShell guideMenu={guideMenu()}>{children}</SiteShell>
        </div>
      </body>
    </html>
  );
}
