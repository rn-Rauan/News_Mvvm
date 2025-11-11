import { News } from "./TypeNews";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Details: { item: News };
};