import type { Metadata } from "next";
import "./styles/globals.css";


export const metadata: Metadata = {
  title: "MagnitGame",
  description: "app game for magnit",
  icons: { icon: '/img/magnit_logo.svg' }
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) 
{
  return (
    <html lang="ru">
      <body className="min-h-full flex flex-col justify-center items-center">
          {children}
        </body>
    </html>
  );
}
