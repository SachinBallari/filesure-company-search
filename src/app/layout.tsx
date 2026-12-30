import { GeistSans } from "geist/font/sans";
import Navigation from "../components/navigation";
import "./globals.css";

export const metadata = { applicationName: "FileSure", icons: {icon: "/mark.svg", apple: "/mark.svg"}, title: "FileSure | Company Intelligence", description: "Find Indian companies by current name, former name or CIN." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={GeistSans.variable}>
    <div className="min-h-dvh md:flex">
      <Navigation />
      <main className="min-w-0 flex-1 px-5 sm:px-10">{children}</main>
    </div>
  </body></html>;
}
