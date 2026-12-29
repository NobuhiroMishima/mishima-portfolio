"use client";
import useIntersectionObserver from "@/components/hooks/useIntersectionObserver";
import { appearUp } from "@/components/utils/appear";
import { FaCheck, FaTimes } from "react-icons/fa";

function ScopeList({ title, items, Icon, iconClass }) {
  return (
    <div className="flex-1 bg-contentgray rounded-lg p-6">
      <h5 className="font-bold text-lg mb-4">{title}</h5>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Icon className={`mt-1 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceScope({ scope }) {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <div
      ref={elementRef}
      className={appearUp(isVisible, "flex flex-col gap-6")}
    >
      <h4 className="font-bold text-2xl">ご依頼いただける範囲</h4>
      <div className="flex flex-col md:flex-row gap-6">
        <ScopeList title="対応すること" items={scope.include} Icon={FaCheck} iconClass="text-taggreen" />
        <ScopeList title="対応していないこと" items={scope.exclude} Icon={FaTimes} iconClass="text-strongred" />
      </div>
      <p>期間の目安：{scope.period}</p>
    </div>
  );
}

export default ServiceScope;
