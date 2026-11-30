"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { previewBooks, previewEvents, previewPosts } from "@/lib/preview-data";

const searchableItems = [
  ...previewBooks.map((book) => ({
    category: "Sample book",
    title: book.title,
    detail: book.author,
    keywords: `${book.genre} ${book.hook} ${book.description}`,
    href: `/library/${book.slug}`,
  })),
  ...previewPosts.map((post) => ({
    category: "Sample post",
    title: post.title,
    detail: post.book.title,
    keywords: `${post.author} ${post.type} ${post.body}`,
    href: `/community/${post.slug}`,
  })),
  ...previewEvents.map((event) => ({
    category: "Sample event",
    title: event.title,
    detail: event.type,
    keywords: `${event.location} ${event.description}`,
    href: `/events/${event.slug}`,
  })),
];

export function SearchDialog() {
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const search = query.trim().toLowerCase();
  const results = search
    ? searchableItems.filter((item) =>
        `${item.title} ${item.detail} ${item.category} ${item.keywords}`
          .toLowerCase()
          .includes(search),
      )
    : [];

  return (
    <Dialog.Root onOpenChange={(open) => !open && setQuery("")}>
      <Dialog.Trigger asChild>
        <button type="button" className="icon-button" aria-label="Search sample content">
          <Search size={19} aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content
          className="search-dialog"
          onOpenAutoFocus={(event) => {
            if (searchInput.current) {
              event.preventDefault();
              searchInput.current.focus();
            }
          }}
        >
          <div className="dialog-heading">
            <Dialog.Title>Search the preview</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" className="icon-button" aria-label="Close search">
                <X size={20} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="dialog-description">
            Search fictional books, posts, and events.
          </Dialog.Description>
          <label className="sr-only" htmlFor="preview-search">
            Search sample content
          </label>
          <div className="search-field">
            <Search size={19} aria-hidden="true" />
            <input
              ref={searchInput}
              id="preview-search"
              type="search"
              placeholder="Try a title, author, or keyword"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
          </div>
          <p className="search-status" role="status">
            {!search
              ? "Start typing to explore the sample content."
              : `${results.length} sample ${results.length === 1 ? "result" : "results"}`}
          </p>
          {results.length > 0 && (
            <ul className="search-results">
              {results.map((item) => (
                <li key={item.href}>
                  <Dialog.Close asChild>
                    <Link href={item.href}>
                      <span>
                        <small>{item.category}</small>
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
