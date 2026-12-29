import Headline from "@/components/elements/title/Headline";
import ArticleCard from "@/features/articles/ArticleCard";
import { articleSources } from "@/features/articles/constants/sources";
import { getArticles } from "@/features/articles/getArticles";
import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";

// 1時間ごとにZenn・noteの最新記事を取り込む
export const revalidate = 3600;

async function Page() {
  const articles = await getArticles();

  return (
    <section className="px-28 max-lg:px-16 max-md:px-10 max-xs:px-5 py-16 pb-24 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-start mb-12">
          <Headline title="Articles" subtitle="投稿した記事" />
        </div>
        <div className="flex flex-col gap-10">
          <p>Zennとnoteに投稿した記事を紹介します。</p>
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 xl:gap-x-20 gap-y-10 place-items-center xl:place-items-start">
              {articles.map((article) => (
                <ArticleCard key={article.url} article={article} />
              ))}
            </div>
          ) : (
            <p>記事を準備中です。各サービスのページもあわせてご覧ください。</p>
          )}
          <ul className="flex flex-wrap gap-x-8 gap-y-3" id="cta_articles_profile">
            {articleSources.map((source) => (
              <li key={source.name}>
                <Link
                  href={source.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 underline"
                >
                  {source.name}で見る
                  <FaExternalLinkAlt className="text-sm" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Page;
