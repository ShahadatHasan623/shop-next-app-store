import ClientProviders from "@/components/ClientProviders";
import { Poppins } from "next/font/google";
import "./globals.css";
export const metadata = {
  title: "Shop",
  description: "Next.js  ",
};
const poppins =Poppins({
  weight:["400","600","700"],
  subsets:["latin"]
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased `}>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
