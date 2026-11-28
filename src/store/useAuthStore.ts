import { create } from "zustand";
import type { IAccount } from "../types/account.types";
export interface IAuthState {
  admin: IAccount | null;
  accessToken: string | null;
  setAccessToken: (token: IAuthState["accessToken"]) => void;
  setAdmin: (admin: IAuthState["admin"]) => void;
}
const useAuthStore = create<IAuthState>((set) => ({
  accessToken: null,
  admin: null,
  setAccessToken: (token) => set({ accessToken: token }),
  setAdmin: (admin) => set({ admin }),
}));
export default useAuthStore;
