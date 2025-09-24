import { Roboto } from "next/font/google";
import "./globals.css";
import Provider from "./components/Hoc/Provider";
import ResponsiveNav from "./components/Helper/Home/Navbar/ResponsiveNav";
import Footer from "./components/Helper/Home/Footer/Footer";
import ScrollToTop from "./components/Helper/ScrollToTop";

const font = Roboto({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "700", "900"],
});

export const metadata = {
  title: "Job Portal | Landing Page",
  description: "Job portal landing page using Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.className} antialiased`}>
        <Provider>
          <ResponsiveNav />
          {children}
          <Footer/>
          <ScrollToTop />
        </Provider>
      </body>
    </html>
  );
}
