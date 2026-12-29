export const metadata = {
  title: "Articles | Missie's portfolio",
  description:
    "MissieがZennとnoteに投稿した記事の一覧です。Web開発やプロダクトづくりに関する記事を掲載しています。",
};

function articlesLayout({ children }) {
  return <main className="mt-[62px] lg:mt-[82px]">{children}</main>;
}

export default articlesLayout;
