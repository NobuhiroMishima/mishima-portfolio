"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Headline from "@/components/elements/title/Headline";
import { categories } from "@/features/service/constants/categories";
import { servicecontent } from "@/features/service/constants/servicecontent";
import ServiceFilter from "@/features/service/ServiceFilter";
import Link from "next/link";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import { appearUp } from "@/components/utils/appear";
import ServiceBanner from "@/features/service/ServiceBanner";
import ServiceVisual from "@/features/service/ServiceVisual";

// 先頭のプランは一覧の上に大きく表示する
const [featured, ...services] = servicecontent;

function ServicePageContent() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { elementRef, isVisible } = useIntersectionObserver();
  const searchParams = useSearchParams();

  useEffect(() => {
    const category = searchParams.get("category");
    if (categories.some(({ name }) => name === category)) {
      setActiveCategory(category);
    }
  }, [searchParams]);

  const filtered =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.type.includes(activeCategory));

  return (
    <section className="px-28 max-lg:px-16 max-md:px-10 max-xs:px-5 py-16 pb-24 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-start mb-12">
          <Headline title="Service" subtitle="サービス" />
        </div>
        <div
          ref={elementRef}
          className={appearUp(isVisible, "flex flex-col gap-10")}
        >
          <div>
            <p>
              Web制作・開発に加えて、スカウト配信代行と動画制作も承っています。お仕事のご依頼・ご相談の際にはページ最下部のお問い合わせからお願いいたします。
              <br />
              ※サービスの詳細は各バナーをご確認ください。
              <br />
              ※下記サービス以外のご相談につきましてもお気軽にご連絡ください。
            </p>
          </div>
          <Link
            href={`/service/${featured.id}`}
            className="block rounded-lg shadow-lg duration-500 hover:shadow-card-md hover:translate-y-[-2px]"
            id="cta_service_banner_exclusive"
          >
            <ServiceVisual service={featured} variant="wide" />
          </Link>
          <div className="flex gap-y-10 lg:flex-row flex-col gap-x-16">
            <ServiceFilter
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 xl:gap-x-10 md:gap-y-10 gap-y-5 content-start">
              {filtered.map((service) => (
                <ServiceBanner key={service.id} service={service} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ServicePageContent />
    </Suspense>
  );
}

export default Page;
