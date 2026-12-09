import "./globals.css";
import Link from "next/link";
import { KrsProvider, TotalSks } from "../context/KrsContext";

export const metadata = { title: "KRS" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <KrsProvider>
          <nav>
            <strong>KRS PAW RA</strong>
            <span>
              <Link href="/">Mata Kuliah</Link>{" | "}
              <Link href="/krs">KRS</Link>{" | "}
              <Link href="/ringkas">Ringkas AI</Link>{" | Total SKS: "}
              <TotalSks />
            </span>
          </nav>
          {children}
        </KrsProvider>
      </body>
    </html>
  );
}
