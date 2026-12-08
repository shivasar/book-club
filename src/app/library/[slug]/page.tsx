import type { Metadata } from "next";
import { MOCK_BOOKS } from "@/lib/book-types";
import { BookDetail } from "@/components/book-detail";
import { notFound } from "next/navigation";

type BookPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return MOCK_BOOKS.map((book) => ({ slug: book.id }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = MOCK_BOOKS.find((item) => item.id === slug);
  if (!book) notFound();

  return {
    title: book.title,
    description: `${book.title} by ${book.author}`,
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = MOCK_BOOKS.find((item) => item.id === slug);
  if (!book) notFound();

  return <BookDetail bookId={slug} />;
}
