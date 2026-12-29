export const metadata = {
  title: "Service | Missie's portfolio",
  description:
    "Missieが提供するWebサイトやデジタルプロダクトのプランニング、デザイン、開発に加え、スカウト配信代行と動画制作のサービスをご紹介します。スポット依頼から長期のコンサルティングまで、課題解決に向けた最適な提案を行います。",
};

function serviceLayout({ children }) {
  return <main className="mt-[62px] lg:mt-[82px]">{children}</main>;
}

export default serviceLayout;
