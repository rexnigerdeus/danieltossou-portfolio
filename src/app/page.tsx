import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

// Redirect bare "/" to the default locale.
// next-intl middleware normally handles this, but an explicit fallback is robust.
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}