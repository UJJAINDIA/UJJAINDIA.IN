import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PHP_MODE } from "@/lib/php";
import { PhpArticle } from "@/components/PhpLive";

/* Shows one article published from the PHP admin panel (?slug=...). Only used in the PHP + MySQL build. */
export const metadata = { title: "Article", robots: { index: false } };

export default function Page() {
  if (!PHP_MODE) notFound();
  return <Suspense><PhpArticle /></Suspense>;
}
