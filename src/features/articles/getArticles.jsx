import { XMLParser } from "fast-xml-parser";
import { articleSources } from "./constants/sources";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
  parseTagValue: false,
  isArray: (name) => name === "item",
});

function toArticle(item, source) {
  const thumbnail = item["media:thumbnail"];
  const image =
    item.enclosure?.url ??
    (typeof thumbnail === "string" ? thumbnail : thumbnail?.url) ??
    null;

  return {
    source,
    title: item.title,
    url: item.link,
    publishedAt: new Date(item.pubDate).toISOString(),
    image,
  };
}

async function fetchSource({ name, feedUrl }) {
  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const feed = parser.parse(await response.text());
    if (!feed.rss?.channel) {
      throw new Error("RSSの形式が想定と異なります");
    }
    return (feed.rss.channel.item ?? []).map((item) => toArticle(item, name));
  } catch (error) {
    console.error(`${name}の記事を取得できませんでした:`, error);
    // ビルド時は取得失敗でデプロイを止めない。
    // 公開後の再生成時は例外を投げ、直前に表示していた一覧を残す。
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return [];
    }
    throw error;
  }
}

export async function getArticles() {
  const results = await Promise.all(articleSources.map(fetchSource));
  return results
    .flat()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
