import { News } from "../types/TypeNews";

export const NEWS_API_KEY = "e73f406422b34fdc9d1ddcb7addcd76e";

export const NEWS_BASE_URL = "https://newsapi.org/v2/everything";


export class NewsService {
  static async getNews(query = "react native"): Promise<News[]> {
    const q = encodeURIComponent(query);
    const url = `${NEWS_BASE_URL}?q=${q}&language=pt&pageSize=30&apiKey=${NEWS_API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Network error: ${res.status} ${text}`);
    }
    const data = await res.json();
    return data.articles ?? [];
  }
}
