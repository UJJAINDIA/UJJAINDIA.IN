import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Site links. Prefetching is off by default: on a static host every link in view would otherwise
 * download the next page's data in the background, which competes with the page that is loading.
 * Navigation still works instantly enough (the page is fetched on click).
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
