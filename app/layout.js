import { getMenu } from "utils/getMenu";
import "../styles/globals.css";
import { Poppins, Ubuntu } from "next/font/google";
import { MainMenu } from "components/MainMenu";
import { Footer } from "components/Footer";
import { getFooter } from "utils/getFooter";
import {
  ConsentProvider,
  CookieBanner,
  AnalyticsScripts,
} from "components/Cookies";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-ubuntu",
});

export default async function RootLayout({ children }) {
  const data = await getMenu();
  const widgetsData = await getFooter();
  const widgets = widgetsData.mainFooterWidgets;

  return (
    <html lang="fr" className={`${poppins.variable} ${ubuntu.variable}`}>
      <body className="font-body">
        <ConsentProvider>
          {/* <AnalyticsScripts gaMeasurementId={process.env.NEXT_PUBLIC_GA_ID} /> */}
          <MainMenu
            items={data.mainMenuItems}
            categories={data.categoriesMenuItems}
          />
          {children}
          <Footer widgets={widgets} />
          <CookieBanner />
        </ConsentProvider>
      </body>
    </html>
  );
}