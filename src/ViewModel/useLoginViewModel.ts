import { useState } from "react";
import { User } from "../Models/types/User";
import { AuthService } from "../Models/Services/AuthService";

export type LoginState = {
  userId: string | null;
  loading: boolean;
  error: string | null;
};

export type LoginActions = {
  handleLogin: (email: string, password: string) => Promise<void>;
};

export function useLoginViewModel(): LoginState & LoginActions {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const service = new AuthService();

  async function handleLogin(email: string, password: string) {
    try {
      setLoading(true);
      setError(null);
      const user: User = await service.login(email, password);
      setUserId(user.uID);
    } catch (err: any) {
      setError(err.message ?? "Erro ao autenticar");
    } finally {
      setLoading(false);
    }
  }

  return { userId, loading, error, handleLogin };
}
