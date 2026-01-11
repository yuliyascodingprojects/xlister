import * as cheerio from "cheerio";

export type ParsedPoshmarkListing = {
  poshmark_id: string;
  title: string;
  price: number;
  image: string | null;
  url: string;
};

export function parseClosetHtml(html: string): ParsedPoshmarkListing[] {
  const $ = cheerio.load(html);
  const listings: ParsedPoshmarkListing[] = [];

  $(".card").each((_, el) => {
    const anchor = $(el).find("a").first();
    const urlPath = anchor.attr("href");
    console.log(urlPath);

    if (!urlPath) return;

    const title = $(el).find(".tile__title").text().trim();
    const priceText = $(el).find(".tile__price").text().replace("$", "");
    const image = $(el).find("img").attr("src") || null;

    const poshmark_id = urlPath.split("/").pop()!;

    listings.push({
      poshmark_id,
      title,
      price: Number(priceText),
      image,
      url: `https://poshmark.com${urlPath}`,
    });
  });

  return listings;
}
