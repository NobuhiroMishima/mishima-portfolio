export const metadata = {
  title: "Works | Missie's portfolio",
  description: "Missieが手掛けたWebサイトやWebアプリの実績をご紹介します。企業サイトやECサイトのリニューアルから、デジタルプロダクトの設計・開発まで、課題解決に向けた制作事例を掲載しています。",
};

function worksLayout({ children }) {
  return (
    <main className="mt-[62px] lg:mt-[82px]">{children}</main>
)
}

export default worksLayout