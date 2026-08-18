import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, footer = true }: { children: ReactNode; footer?: boolean }) {
  return (
    <div className="min-h-screen bg-black px-5 py-6 text-white sm:px-8 lg:px-12">
      <Header />
      <main>{children}</main>
      {footer && <Footer />}
    </div>
  );
}