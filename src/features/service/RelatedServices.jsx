"use client";
import React from "react";
import { servicecontent } from "./constants/servicecontent.jsx";
import SubHeadline from "@/components/elements/title/SubHeadline.jsx";
import ServiceBanner from "./ServiceBanner.jsx";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import { appearUp } from "@/components/utils/appear";

const RelatedServices = ({ currentService }) => {
  const { elementRef, isVisible } = useIntersectionObserver();
  const currentType = currentService.type;

  const relatedServices = servicecontent.slice(1).filter(
    (service) =>
      service.id !== currentService.id && // 現在のサービスを除外
      service.type.some((type) => currentType.includes(type)) // typeが一致するものをフィルタリング
  );

  // 同じ種類のサービスがない場合は、他のサービスを紹介する
  const services =
    relatedServices.length > 0
      ? relatedServices
      : servicecontent
          .slice(1)
          .filter((service) => service.id !== currentService.id)
          .slice(0, 3);

  return (
    <div ref={elementRef} className={appearUp(isVisible, "flex flex-col")}>
      <SubHeadline text="Related Services" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceBanner key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default RelatedServices;
