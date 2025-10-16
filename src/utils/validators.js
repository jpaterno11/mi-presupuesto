// Utilidades para validación de formularios
export const validateMovement = (movement) => {
  const errors = {};
  
  if (!movement.description || movement.description.trim().length < 3) {
    errors.description = 'La descripción debe tener al menos 3 caracteres';
  }
  
  if (!movement.category) {
    errors.category = 'Debe seleccionar una categoría';
  }
  
  if (!movement.type) {
    errors.type = 'Debe seleccionar un tipo';
  }
  
  if (!movement.amount || parseFloat(movement.amount) <= 0) {
    errors.amount = 'El monto debe ser un número positivo';
  }
  
  if (!movement.date) {
    errors.date = 'Debe seleccionar una fecha';
  } else if (new Date(movement.date) > new Date()) {
    errors.date = 'La fecha no puede ser futura';
  }
  
  return errors;
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidAmount = (amount) => {
  return !isNaN(parseFloat(amount)) && parseFloat(amount) > 0;
};
