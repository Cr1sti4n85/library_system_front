export const formatDate = (date: string) => {
  const meses = [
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

  const [anio, mes, dia] = date.split("-").map(Number);

  return `${dia} de ${meses[mes - 1]}, ${anio}`;
};
