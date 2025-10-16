// Datos mockeados para la primera entrega
export const mockMovements = [
  {
    id: 1,
    description: "Salario mensual",
    category: "ingresos",
    type: "ingreso",
    amount: 50000,
    date: "2024-10-01"
  },
  {
    id: 2,
    description: "Supermercado",
    category: "alimentacion",
    type: "gasto",
    amount: 15000,
    date: "2024-10-02"
  },
  {
    id: 3,
    description: "Transporte público",
    category: "transporte",
    type: "gasto",
    amount: 2000,
    date: "2024-10-03"
  },
  {
    id: 4,
    description: "Cine",
    category: "ocio",
    type: "gasto",
    amount: 3000,
    date: "2024-10-04"
  },
  {
    id: 5,
    description: "Freelance diseño",
    category: "ingresos",
    type: "ingreso",
    amount: 12000,
    date: "2024-10-05"
  },
  {
    id: 6,
    description: "Ropa",
    category: "vestimenta",
    type: "gasto",
    amount: 8000,
    date: "2024-10-06"
  },
  {
    id: 7,
    description: "Restaurante",
    category: "alimentacion",
    type: "gasto",
    amount: 4500,
    date: "2024-10-07"
  },
  {
    id: 8,
    description: "Gimnasio",
    category: "salud",
    type: "gasto",
    amount: 5000,
    date: "2024-10-08"
  }
];

export const categories = [
  { value: "alimentacion", label: "Alimentación" },
  { value: "transporte", label: "Transporte" },
  { value: "ocio", label: "Ocio" },
  { value: "vestimenta", label: "Vestimenta" },
  { value: "salud", label: "Salud" },
  { value: "educacion", label: "Educación" },
  { value: "hogar", label: "Hogar" },
  { value: "ingresos", label: "Ingresos" }
];

export const types = [
  { value: "ingreso", label: "Ingreso" },
  { value: "gasto", label: "Gasto" }
];
