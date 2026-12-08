"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

// The storefront pages are statically cached (ISR). Admin edits call this so
// changes show up right away instead of after the revalidate window.
export async function revalidateStorefront() {
  const { userId } = await auth();
  if (!userId) return;
  revalidatePath("/", "layout");
}
