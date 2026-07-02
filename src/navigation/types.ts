import { CategoryId } from '../data/poems';

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  Detail: { poemId: string };
  CategoriesMenu: undefined;
  Category: { categoryId: CategoryId };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
  AI: undefined;
  Settings: undefined;
};
