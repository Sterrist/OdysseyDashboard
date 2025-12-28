import type { Metadata } from "next";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { NetworkProvider } from "@/context/NetworkContext";

export const metadata: Metadata = {
  title: "Odyssey Dashboard",
  description: "Personal dashboard for your services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <NetworkProvider>
            {children}
          </NetworkProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
