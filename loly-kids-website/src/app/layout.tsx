import { Readex_Pro } from "next/font/google"; 
import "./globals.css";
import QClientProviders from "../../providers/queryProvider";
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
    <html lang="en" dir="ltr">
      <body className={`${readex.variable} font-sans`}>
        <QClientProviders>
          {children}
          </QClientProviders>
      </body>
    </html>
  );
}
