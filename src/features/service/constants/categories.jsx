// サービスのカテゴリ。フィルター・トップのカード・バナーの配色で共通して使う
export const categories = [
  { name: "Recruiting", accent: "#FF7A59" },
  { name: "Movie", accent: "#A99BFF" },
  { name: "Planning", accent: "#FFB454" },
  { name: "Design", accent: "#FF8FC0" },
  { name: "Development", accent: "#5CB8FF" },
];

export function getAccent(categoryName) {
  return categories.find(({ name }) => name === categoryName)?.accent ?? "#FFB454";
}
