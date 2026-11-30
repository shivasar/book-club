import Link from "next/link";
import { ArrowUpRight, BookOpen, Heart, MessageCircle } from "lucide-react";
import type { PreviewPost } from "@/lib/preview-data";

export function PostCard({ post }: { post: PreviewPost }) {
  return (
    <article className="post-card">
      <div className="post-card__header">
        <div className="avatar" aria-hidden="true">
          {post.initials}
        </div>
        <div>
          <p className="post-card__author">{post.author}</p>
          <p className="post-card__byline">Sample member post</p>
        </div>
        <span className="post-type">{post.type}</span>
      </div>
      <Link href={`/community/${post.slug}`} className="post-card__title">
        <h3>{post.title}</h3>
      </Link>
      <p className="post-card__body">{post.body}</p>
      <Link href={`/library/${post.book.slug}`} className="post-card__book">
        <BookOpen size={15} aria-hidden="true" />
        {post.book.title}
      </Link>
      <div className="post-card__footer">
        <div className="post-card__stats" aria-label="Sample activity">
          <span>
            <Heart size={16} aria-hidden="true" /> {post.likes}
          </span>
          <span>
            <MessageCircle size={16} aria-hidden="true" /> {post.comments}
          </span>
        </div>
        <Link href={`/community/${post.slug}`} className="text-link">
          Read post <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
