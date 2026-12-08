"use client";

import { useCallback } from "react";
import { useMutation } from "convex/react";
import type { FunctionReference, OptionalRestArgs } from "convex/server";
import { revalidateStorefront } from "@/lib/revalidate-storefront";

// useMutation for admin edits that change what shoppers see (products,
// collections, site content). After the mutation succeeds it purges the cached
// storefront pages. A failed purge is not an error: pages refresh on their own
// within the revalidate window.
export function useStorefrontMutation<
  Mutation extends FunctionReference<"mutation">,
>(mutation: Mutation) {
  const mutate = useMutation(mutation);
  return useCallback(
    async (...args: OptionalRestArgs<Mutation>) => {
      const result = await mutate(...args);
      void revalidateStorefront().catch(() => {});
      return result;
    },
    [mutate],
  );
}
