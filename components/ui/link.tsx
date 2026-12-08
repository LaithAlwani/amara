"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";

// How long the pointer must rest on a link before we prefetch it. Long enough
// that sweeping the mouse across the page fetches nothing.
const HOVER_PREFETCH_DELAY_MS = 240;

// Drop-in replacement for next/link. Viewport prefetching is off (every
// prefetch is a server request); instead the route is prefetched only after a
// deliberate hover.
export default function Link({
  href,
  onMouseEnter,
  onMouseLeave,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "prefetch">) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancel() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  useEffect(() => cancel, []);

  return (
    <NextLink
      {...props}
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        if (typeof href !== "string") return;
        cancel();
        timer.current = setTimeout(
          () => router.prefetch(href),
          HOVER_PREFETCH_DELAY_MS,
        );
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        cancel();
      }}
    />
  );
}
