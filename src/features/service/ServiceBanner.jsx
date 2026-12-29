"use client";
import React from "react";
import Link from "next/link";
import { appear } from "@/components/utils/appear";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import ServiceVisual from "./ServiceVisual";

function ServiceBanner({ service }) {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <Link
      href={`/service/${service.id}`}
      ref={elementRef}
      className={appear(isVisible, "block w-full max-w-[400px]")}
      id="cta_service_banner"
    >
      <div className="h-full rounded-lg shadow-lg duration-500 hover:shadow-card-md hover:translate-y-[-2px]">
        <ServiceVisual service={service} />
      </div>
    </Link>
  );
}

export default ServiceBanner;
