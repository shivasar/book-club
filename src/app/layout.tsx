import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Book Club",
    template: "%s | Book Club",
  },
  description: "A welcoming home for readers, book discussions, and club events.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <div className="preview-banner">
              <strong>Preview mode</strong>
              <span>Books, posts, and events are fictional sample content.</span>
            </div>
            <SiteHeader />
            {children}
            <SiteFooter />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
