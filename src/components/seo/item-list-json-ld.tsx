import JsonLd from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/site";

export default function ItemListJsonLd({
  name,
  items,
}: {
  name: string;
  items: Array<{ name: string; path: string }>;
}) {
  if (!items.length) return null;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      }}
    />
  );
}
