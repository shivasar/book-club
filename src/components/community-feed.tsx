"use client";

import { useState } from "react";
import { previewBooks, previewPosts, type PostType } from "@/lib/preview-data";
import { PostCard } from "./post-card";

const filters: Array<"All" | PostType> = [
  "All",
  "Currently reading",
  "Quote",
  "Discussion",
  "Review",
];

export function CommunityFeed() {
  const [type, setType] = useState<"All" | PostType>("All");
  const [book, setBook] = useState("");
  const results = previewPosts.filter(
    (post) =>
      (type === "All" || post.type === type) &&
      (!book || post.book.slug === book),
  );

  return (
    <>
      <div className="filter-chips" role="group" aria-label="Filter posts by type">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={type === filter}
            onClick={() => setType(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="toolbar community-toolbar">
        <div className="toolbar-field">
          <label htmlFor="post-book">Filter by sample book</label>
          <select
            id="post-book"
            value={book}
            onChange={(event) => setBook(event.target.value)}
          >
            <option value="">All books</option>
            {previewBooks.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="results-count" role="status">
        Showing {results.length} sample {results.length === 1 ? "post" : "posts"}
      </p>
      {results.length ? (
        <div className="feed-stack">
          {results.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>No sample posts match</strong>
          <p>Try another post type or book.</p>
        </div>
      )}
    </>
  );
}
