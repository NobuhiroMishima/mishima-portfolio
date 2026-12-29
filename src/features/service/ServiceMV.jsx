"use client";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import { appearRight } from "@/components/utils/appear";
import ServiceVisual from "./ServiceVisual";

function ServiceMV({ plan }) {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <div
      ref={elementRef}
      className={appearRight(isVisible, "w-full max-w-[400px] max-lg:order-2")}
    >
      <ServiceVisual service={plan} variant="square" />
    </div>
  );
}

export default ServiceMV;
