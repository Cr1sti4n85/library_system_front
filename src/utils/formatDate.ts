export const formatDate = (date: string) => {
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];

  const [year, month, day] = date.split("T")[0].split("-").map(Number);
  const time = date.split("T")[1];

  if (!time) return `${day} de ${months[month - 1]}, ${year}`;

  const [hour, minute] = time.split(":");
  return `${day} de ${months[month - 1]}, ${year} ${hour}:${minute}`;
};
