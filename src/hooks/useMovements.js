import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { mockMovements } from '../data/movements';

export const useMovements = () => {
  const [movements, setMovements] = useLocalStorage('movements', mockMovements);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    search: '',
    dateFrom: '',
    dateTo: ''
  });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Filtrar y ordenar movimientos
  const filteredMovements = movements
    .filter(movement => {
      if (filters.type && movement.type !== filters.type) return false;
      if (filters.category && movement.category !== filters.category) return false;
      if (filters.search && !movement.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.dateFrom && new Date(movement.date) < new Date(filters.dateFrom)) return false;
      if (filters.dateTo && new Date(movement.date) > new Date(filters.dateTo)) return false;
      return true;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      if (sortBy === 'date') {
        aValue = new Date(a.date);
        bValue = new Date(b.date);
      } else if (sortBy === 'amount') {
        aValue = a.amount;
        bValue = b.amount;
      } else {
        aValue = a[sortBy];
        bValue = b[sortBy];
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Calcular totales
  const totals = movements.reduce((acc, movement) => {
    if (movement.type === 'ingreso') {
      acc.ingresos += movement.amount;
    } else {
      acc.gastos += movement.amount;
    }
    return acc;
  }, { ingresos: 0, gastos: 0 });

  totals.balance = totals.ingresos - totals.gastos;

  // Funciones para manejar movimientos
  const addMovement = (movement) => {
    const newMovement = {
      ...movement,
      id: Date.now(),
      amount: parseFloat(movement.amount)
    };
    setMovements(prev => [...prev, newMovement]);
  };

  const updateMovement = (id, updatedMovement) => {
    setMovements(prev => 
      prev.map(movement => 
        movement.id === id 
          ? { ...updatedMovement, id, amount: parseFloat(updatedMovement.amount) }
          : movement
      )
    );
  };

  const deleteMovement = (id) => {
    setMovements(prev => prev.filter(movement => movement.id !== id));
  };

  const clearAllMovements = () => {
    setMovements([]);
  };

  return {
    movements: filteredMovements,
    allMovements: movements,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    totals,
    addMovement,
    updateMovement,
    deleteMovement,
    clearAllMovements
  };
};
