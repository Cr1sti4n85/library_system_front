export const formatLastLogin = (iso: string) =>
  new Date(iso).toLocaleString("es-MX", {
    dateStyle: "long",
    timeStyle: "short",
  });
