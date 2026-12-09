export const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency }).format(price);
