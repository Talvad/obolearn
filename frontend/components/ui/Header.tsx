/**
 * Header — Modern LMS navigation.
 *
 * Server component shell that reads the session and delegates interactivity
 * to HeaderClient.
 */

import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { HeaderClient } from "@/components/ui/HeaderClient";

const NAV_LINKS = [
  { href: "/courses", label: "Browse" },
  { href: "/dashboard", label: "Dashboard" },
];

export default async function Header() {
  const user = await getSessionUser();

  return <HeaderClient user={user} />;
}
