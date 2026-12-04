import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { StoreProvider } from "@/providers/store-provider";
import { AuthInitializer } from "@/components/layout/auth-initializer";
import { ThemeProvider } from "@/context/theme-context";

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Dashboard",
};

const outfit = Outfit({
  subsets: ["latin"],
});

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = await getMessages();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <StoreProvider>
              <AuthInitializer>{children}</AuthInitializer>
            </StoreProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
