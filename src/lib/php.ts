/** True when the site is built as plain HTML for PHP + MySQL hosting (no Node server). */
export const PHP_MODE = process.env.NEXT_PUBLIC_PHP_API === "1";
export const phpPostHref = (slug: string) => `/insights/article/?slug=${encodeURIComponent(slug)}`;
export const phpProjectHref = (slug: string) => `/portfolio/project/?slug=${encodeURIComponent(slug)}`;
