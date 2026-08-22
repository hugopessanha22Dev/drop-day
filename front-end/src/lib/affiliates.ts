import type { StoreLink } from "@/lib/types";

function affiliateEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

function searchQuery(gameName: string): string {
  // Physical copies / related merch tend to match better with "jogo"
  return `${gameName} jogo`;
}

/** Amazon Associates search deep-link (BR by default). */
export function amazonAffiliateLink(gameName: string): StoreLink | null {
  const tag = affiliateEnv("NEXT_PUBLIC_AMAZON_AFFILIATE_TAG");
  if (!tag) return null;

  const domain =
    affiliateEnv("NEXT_PUBLIC_AMAZON_DOMAIN") ?? "www.amazon.com.br";
  const q = encodeURIComponent(searchQuery(gameName));
  const url = `https://${domain}/s?k=${q}&tag=${encodeURIComponent(tag)}`;

  return { id: 201, name: "Amazon", url };
}

/**
 * Shopee Affiliate search deep-link.
 *
 * Prefer a full template from the Shopee Affiliate portal:
 *   NEXT_PUBLIC_SHOPEE_AFFILIATE_SEARCH_TEMPLATE=
 *     https://shopee.com.br/search?keyword={query}&utm_source=an_XXXX&utm_medium=affiliates&utm_campaign=...
 *
 * Or just set NEXT_PUBLIC_SHOPEE_AFFILIATE_ID (usually like an_123456).
 */
export function shopeeAffiliateLink(gameName: string): StoreLink | null {
  const query = searchQuery(gameName);
  const queryEncoded = encodeURIComponent(query);
  const template = affiliateEnv("NEXT_PUBLIC_SHOPEE_AFFILIATE_SEARCH_TEMPLATE");

  if (template) {
    const url = template
      .replaceAll("{query}", query)
      .replaceAll("{queryEncoded}", queryEncoded);
    return { id: 202, name: "Shopee", url };
  }

  const affiliateId = affiliateEnv("NEXT_PUBLIC_SHOPEE_AFFILIATE_ID");
  if (!affiliateId) return null;

  const url = new URL("https://shopee.com.br/search");
  url.searchParams.set("keyword", query);
  url.searchParams.set("utm_source", affiliateId);
  url.searchParams.set("utm_medium", "affiliates");
  url.searchParams.set("utm_campaign", "dropday");
  url.searchParams.set("utm_content", "----");

  return { id: 202, name: "Shopee", url: url.toString() };
}

/** Always-on marketplace affiliate links for a game title. */
export function getAffiliateBuyLinks(gameName: string): StoreLink[] {
  return [amazonAffiliateLink(gameName), shopeeAffiliateLink(gameName)].filter(
    (x): x is StoreLink => x != null,
  );
}

export function affiliatesConfigured(): boolean {
  return getAffiliateBuyLinks("test").length > 0;
}
