import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "Next.js Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "20px", background: "#eee" }}>
          <Link href="/" style={{ marginRight: 15 }}>
            Home
          </Link>

          <Link href="/about" style={{ marginRight: 15 }}>
            About
          </Link>

          <Link href="/projects" style={{ marginRight: 15 }}>
            Projects
          </Link>

          <Link href="/skills" style={{ marginRight: 15 }}>
            Skills
          </Link>

          <Link href="/contact">Contact</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
