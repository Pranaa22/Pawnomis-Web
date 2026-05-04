export const siteConfig = {
  name: "Pawnomis",
  description: "Streetwear, Y2K, edgy—clean modern pieces built for daily flex.",
  url: "https://pawnomis.vercel.app", // ganti nanti setelah deploy
  ogImage: "/og.png"
};

export function buildTitle(page?: string) {
  return page ? `${page} • ${siteConfig.name}` : siteConfig.name;
}
