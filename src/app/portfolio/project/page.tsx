import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PHP_MODE } from "@/lib/php";
import { PhpProject } from "@/components/PhpLive";

/* Shows one project published from the PHP admin panel (?slug=...). Only used in the PHP + MySQL build. */
export const metadata = { title: "Project", robots: { index: false } };

export default function Page() {
  if (!PHP_MODE) notFound();
  return <Suspense><PhpProject /></Suspense>;
}
