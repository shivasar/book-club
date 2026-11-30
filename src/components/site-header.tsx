"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, BookOpenText, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentPage, navigation } from "@/lib/navigation";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

function Brand() {
  return (
    <Link href="/" className="brand">
      <span className="brand__mark" aria-hidden="true">
        <BookOpenText size={21} />
      </span>
      <span className="brand__text">
        <strong>the book club</strong>
        <span>A LITTLE MORE TO THE STORY</span>
      </span>
      <span className="sr-only">Home</span>
    </Link>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="icon-button mobile-menu-trigger" aria-label="Open menu">
          <Menu size={22} aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="mobile-drawer">
          <div className="dialog-heading">
            <Dialog.Title>Explore Book Club</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" className="icon-button" aria-label="Close menu">
                <X size={21} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="dialog-description">
            Find your way around the preview.
          </Dialog.Description>
          <nav aria-label="Mobile menu">
            {navigation.map(({ href, label, icon: Icon }) => (
              <Dialog.Close asChild key={href}>
                <Link
                  href={href}
                  className="drawer-link"
                  aria-current={isCurrentPage(pathname, href) ? "page" : undefined}
                >
                  <Icon size={19} aria-hidden="true" />
                  {label}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Dialog.Close>
            ))}
          </nav>
          <Dialog.Close asChild>
            <Link href="/join" className="button button-primary drawer-join">
              Explore membership <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Dialog.Close>
          <Dialog.Close asChild>
            <Link href="/login" className="drawer-login">
              Preview log in
            </Link>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isCurrentPage(pathname, href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <SearchDialog />
            <ThemeToggle />
            <Link href="/login" className="header-login">Log in</Link>
            <Link href="/join" className="button button-primary header-join">
              Join the club <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </header>
      <nav className="bottom-nav" aria-label="Quick navigation">
        {navigation.slice(0, 4).map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isCurrentPage(pathname, href) ? "page" : undefined}
          >
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
