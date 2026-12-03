import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/site";

export default function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path?: string }>;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          ...(item.path ? { item: absoluteUrl(item.path) } : {}),
        })),
      }}
    />
  );
}
