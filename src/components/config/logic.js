export const isPresentInFavorites = (favorites, shop) => {
  if (!favorites) return false;

  for (let item of favorites) {
    if (shop.id === item.id) {
      return true;
    }
  }
  return false;
}
