// Адреса, которых на сайте нет. Ссылки старого сайта из Google ведём на новый
// товар или раздел (308), остальное — обычная 404.
import { notFound, permanentRedirect } from "next/navigation";
import { resolveOldLink } from "@/lib/seo/oldLinks";

export const metadata = { robots: { index: false, follow: true } };

export default async function OldLinkPage({ params, searchParams }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const target = await resolveOldLink(slug, query);
  if (target) permanentRedirect(target);
  notFound();
}
