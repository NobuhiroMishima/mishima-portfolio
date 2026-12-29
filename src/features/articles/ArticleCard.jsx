"use client";
import CategoryBadge from "@/components/elements/badge/CategoryBadge";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import { appear } from "@/components/utils/appear";
import Image from "next/image";
import Link from "next/link";

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "long",
  timeZone: "Asia/Tokyo",
});

function ArticleCard({ article }) {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <Link
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      ref={elementRef}
      className={appear(isVisible)}
      id="cta_articles_card"
    >
      <article className="w-[312px] min-h-[300px] bg-contentgray p-4 flex flex-col gap-3 rounded-lg duration-500 shadow-md hover:shadow-card-md hover:translate-y-[-2px]">
        {article.image ? (
          <Image
            src={article.image}
            alt=""
            width={280}
            height={147}
            unoptimized
            className="w-[280px] h-[147px] object-cover rounded-xl"
          />
        ) : (
          <div className="w-[280px] h-[147px] rounded-xl bg-heroblack text-white flex items-center justify-center text-2xl">
            {article.source}
          </div>
        )}
        <div className="flex items-center gap-3">
          <CategoryBadge text={article.source} />
          <time dateTime={article.publishedAt} className="text-sm">
            {dateFormatter.format(new Date(article.publishedAt))}
          </time>
        </div>
        <h4 className="font-bold line-clamp-3">{article.title}</h4>
      </article>
    </Link>
  );
}

export default ArticleCard;
