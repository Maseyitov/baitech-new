import NewsDetail from "@/components/news/NewsDetail";
import { getServerJSONOrMissing } from "@/lib/api/server";
import { localize } from "@/lib/api/localize";
import { notFound } from "next/navigation";

// Метаданные и Schema.org — в ./layout.jsx
export default async function Page({ params }) {
  const { id } = await params;
  const { data, missing } = await getServerJSONOrMissing(
    `/banners/banners/${encodeURIComponent(id)}/`,
  );
  // Удалённая новость — настоящая 404, а не пустая страница с кодом 200
  if (missing) notFound();
  return <NewsDetail initialItem={data ? localize(data) : null} />;
}
