import "./../styles/globals.css";
import Nav from "../components/Nav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Захиалгын систем",
  description: "Orders + Deliveries + Boosts + Payroll",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body>
        <Nav />
        <main className="container-xl">{children}</main>
      </body>
    </html>
  );
}
