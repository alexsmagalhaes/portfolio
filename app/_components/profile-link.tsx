"use client";

import type { ComponentProps } from "react";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

/** Internal link that keeps the current ?role= so the tailored version sticks. */
export function ProfileLink({ href, ...props }: ComponentProps<typeof Link>) {
  const role = useSearchParams().get("role");
  const roleHref = role ? `${href}?role=${encodeURIComponent(role)}` : href;

  return <Link href={roleHref} {...props} />;
}
