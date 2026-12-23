import { Readex_Pro } from "next/font/google"; // اخترت لكِ Readex Pro لأنه الأنسب للأطفال
import "./globals.css";
import QClientProviders from "../../providers/queryProvider";
import Navbar from "../../components/ANavbar";
import Footer from "../../components/Footer";
// {
//   "identifier": "admin@example.com",
//   "password": "admin@loly1579"
// }
const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-readex", 
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${readex.variable} font-sans`}>
        <QClientProviders>
          <Navbar />
  
    
          {children}
           <Footer />
          </QClientProviders>
      </body>
    </html>
  );
}