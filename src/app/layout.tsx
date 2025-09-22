import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "VIP Shine Portfolio",
  description: "A shining modern portfolio with Next.js & TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-extrabold text-white shine-text">
              ✨ My Portfolio
            </h1>
            <div className="space-x-6">
              <Link href="/" className="text-white font-semibold hover:underline">
                Home
              </Link>
              <Link href="/about" className="text-white font-semibold hover:underline">
                About
              </Link>
              <Link href="/contact" className="text-white font-semibold hover:underline">
                Contact
              </Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 py-6 mt-20 text-center">
          <p className="text-white font-semibold shine-text">
            © {new Date().getFullYear()} Khurram Shahzad | All Rights Reserved 🌟
          </p>
        </footer>
      </body>
    </html>
  );
}
