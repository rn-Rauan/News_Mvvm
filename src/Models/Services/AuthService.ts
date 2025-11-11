import { User } from "../types/User";

export class AuthService {
  async login(email: string, password: string): Promise<User> {
    await new Promise((r) => setTimeout(r, 1000));
    if (email != "user@example.com" || password != "password") {
      throw new Error("invalid credentials");
    }
    return { uID: "123", userName: "user123" };
  }
}
