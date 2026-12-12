export interface Short {
  id: string;
  title: string;
  articleSlug?: string;
}

export const shortsChannelId = "UCgcza23D9pvm0-zLFRjYDjw";

export const shortsChannelUrl = "https://www.youtube.com/@qyrnsec/shorts";

export const shorts: Short[] = [
  {
    id: "_O3Fiv3boqQ",
    title: "Mon site s'est fait attaquer le lendemain de son lancement",
    articleSlug: "trois-vagues-attaque-clubcine-2026",
  },
  {
    id: "FqyuUTTuU3E",
    title: "Password spraying : pourquoi l'alerte brute force le rate",
  },
  {
    id: "Xf-wAQGE0ho",
    title: "Impossible travel : comment un SOC repère un compte volé",
  },
  {
    id: "Wj1Pj4zj2iA",
    title: "Comment repérer un mail de phishing en 30 secondes",
  },
  {
    id: "eD95ttXTSpg",
    title: "Comment un SOC repère une injection SQL dans les logs en 30 sec",
    articleSlug: "sqli-log-patterns-soc-2026",
  },
  {
    id: "mN3kXziSK9M",
    title: "3 flags cookies que ton app oublie sûrement",
  },
];

export function getShortPosterPath(id: string): string {
  return `/shorts/${id}.webp`;
}

export function getShortUrl(id: string): string {
  return `https://www.youtube.com/shorts/${id}`;
}
