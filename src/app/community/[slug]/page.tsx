import type { Metadata } from "next";
import { ArrowLeft, Bookmark, Flag, Heart } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { previewPosts } from "@/lib/preview-data";

type PostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return previewPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = previewPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return {
    title: post.title,
    description: "A fictional sample discussion in the Book Club preview.",
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = previewPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main id="main-content" tabIndex={-1} className="container content-section narrow-content">
      <Link href="/community" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Back to the community
      </Link>
      <article className="detail-panel">
        <p className="eyebrow">SAMPLE {post.type}</p>
        <h1 className="detail-title">{post.title}</h1>
        <div className="post-card__header detail-author">
          <div className="avatar" aria-hidden="true">{post.initials}</div>
          <div>
            <p className="post-card__author">{post.author}</p>
            <p className="post-card__byline">Fictional member</p>
          </div>
        </div>
        <p className="detail-copy">{post.body}</p>
        <Link href={`/library/${post.book.slug}`} className="post-card__book">
          About the sample book: {post.book.title}
        </Link>
        <div className="detail-actions">
          <button type="button" className="button button-outline" disabled>
            <Heart size={16} aria-hidden="true" /> Like
          </button>
          <button type="button" className="button button-outline" disabled>
            <Bookmark size={16} aria-hidden="true" /> Save
          </button>
          <button type="button" className="button button-outline" disabled>
            <Flag size={16} aria-hidden="true" /> Report
          </button>
        </div>
        <p className="action-note">Member actions are not connected in this preview.</p>
      </article>
      <section className="detail-subsection">
        <h2>A sample reply</h2>
        <p>Replies and activity counts are illustrative, not real conversations.</p>
        <div className="sample-reply">
          <div className="avatar" aria-hidden="true">AR</div>
          <div>
            <strong>A reader &middot; Sample reply</strong>
            <p>I would love to hear what other readers think about this.</p>
          </div>
        </div>
        <div className="reply-preview">
          <label htmlFor="reply-preview">Add a reply</label>
          <textarea id="reply-preview" rows={3} placeholder="Replies are coming soon" disabled />
          <button type="button" className="button button-primary" disabled>
            Post reply
          </button>
        </div>
      </section>
    </main>
  );
}
