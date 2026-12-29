import { categories } from "./constants/categories";

const filters = [
  { value: "all", label: "全て" },
  ...categories.map(({ name }) => ({ value: name, label: name })),
];

function ServiceFilter({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex flex-wrap lg:flex-col gap-2 md:gap-5">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          className={`py-1 px-3 rounded-lg ${
            activeCategory === value ? "bg-taggreen text-white" : ""
          }`}
          id={`cta_service_filter_${value.toLowerCase()}`}
          onClick={() => setActiveCategory(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default ServiceFilter;
