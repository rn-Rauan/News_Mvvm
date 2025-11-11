import { useState } from "react";
import { NewsService } from "../Models/Services/NewsServices";
import { News } from "../Models/types/TypeNews";

export function useNewsViewModel() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchNews(query = "react native") {
    try {
      setLoading(true);
      setError(null);
      if(query == ""){
        query = "atualidade"
      }
      const result = await NewsService.getNews(query);
      setNews(result);
    } catch (err: any) {
      setError(err.message ?? "Erro ao buscar notícias");
      setNews([]);
    } finally {
      setLoading(false);
    }
  }

  return { news, loading, error, fetchNews, setNews };
}
