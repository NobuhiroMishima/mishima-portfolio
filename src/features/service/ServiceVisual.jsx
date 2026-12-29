import { getAccent } from "./constants/categories";
import ServiceMotif from "./ServiceMotif";

function formatPrice(price) {
  return `${price / 10000}万円〜`;
}

const layouts = {
  card: {
    frame: "h-full min-h-[148px] p-5 gap-3",
    title: "text-lg md:max-xl:text-base xl:text-xl",
    motif: "w-24 md:max-xl:w-16 xl:w-28",
  },
  wide: {
    frame: "p-6 lg:px-12 gap-8",
    title: "text-xl sm:text-2xl lg:text-3xl",
    motif: "w-24 sm:w-32",
  },
  square: {
    frame: "aspect-square p-8 flex-col-reverse !items-start justify-between",
    title: "text-2xl",
    motif: "w-40 sm:w-48 self-center",
  },
};

// サービスのバナー。画像ではなくデータから描画するので、文言はservicecontentを直せば変わる
function ServiceVisual({ service, variant = "card" }) {
  const accent = getAccent(service.type[0]);
  const layout = layouts[variant];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg bg-heroblack text-white flex items-center justify-between ${layout.frame}`}
    >
      <span
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ backgroundColor: accent }}
      />
      <div className="flex flex-col gap-1 min-w-0 [word-break:auto-phrase]">
        <p className="text-xs font-bold" style={{ color: accent }}>
          {service.type.join(" / ")}
        </p>
        <p className={`font-bold leading-snug ${layout.title}`}>
          {service.name}
        </p>
        <p className="text-xs sm:text-sm text-white/80">{service.subcatch}</p>
        <p className="mt-1 text-sm font-bold">{formatPrice(service.minprice)}</p>
      </div>
      <ServiceMotif
        name={service.motif}
        accent={accent}
        className={`shrink-0 ${layout.motif}`}
      />
    </div>
  );
}

export default ServiceVisual;
