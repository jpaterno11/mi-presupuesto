import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMovements } from '../hooks/useMovements';
import { categories, types } from '../data/movements';
import { useTheme } from '../context/ThemeContext';

const EditMovement = () => {
  const { isDarkMode } = useTheme();
  const { allMovements, updateMovement } = useMovements();
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    description: '',
    category: '',
    type: 'gasto',
    amount: '',
    date: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const movement = allMovements.find(m => m.id === parseInt(id));
    if (movement) {
      setFormData({
        description: movement.description,
        category: movement.category,
        type: movement.type,
        amount: movement.amount.toString(),
        date: movement.date
      });
    } else {
      navigate('/');
    }
    setLoading(false);
  }, [id, allMovements, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.description.trim() || formData.description.trim().length < 3) {
      newErrors.description = 'La descripción debe tener al menos 3 caracteres';
    }
    
    if (!formData.category) {
      newErrors.category = 'Debe seleccionar una categoría';
    }
    
    if (!formData.type) {
      newErrors.type = 'Debe seleccionar un tipo';
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'El monto debe ser un número positivo';
    }
    
    if (!formData.date) {
      newErrors.date = 'Debe seleccionar una fecha';
    } else if (new Date(formData.date) > new Date()) {
      newErrors.date = 'La fecha no puede ser futura';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      updateMovement(parseInt(id), formData);
      navigate('/');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Cargando...</div>
      </div>
    );
  }

  return (
    <div className={`max-w-2xl mx-auto transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    } rounded-lg p-6`}>
      <h2 className="text-2xl font-bold mb-6">Editar Movimiento</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            Descripción *
          </label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Ej: Supermercado, Salario, etc."
            className={`w-full px-3 py-2 border rounded-lg transition-colors duration-200 ${
              errors.description
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : isDarkMode
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400 focus:ring-blue-400'
                  : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
            }`}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Tipo *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg transition-colors duration-200 ${
                errors.type
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400 focus:ring-blue-400'
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
              }`}
            >
              <option value="">Seleccionar tipo</option>
              {types.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.type}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Categoría *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg transition-colors duration-200 ${
                errors.category
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400 focus:ring-blue-400'
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
              }`}
            >
              <option value="">Seleccionar categoría</option>
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.category}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Monto *
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={`w-full px-3 py-2 border rounded-lg transition-colors duration-200 ${
                errors.amount
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400 focus:ring-blue-400'
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
              }`}
            />
            {errors.amount && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Fecha *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className={`w-full px-3 py-2 border rounded-lg transition-colors duration-200 ${
                errors.date
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-400 focus:ring-blue-400'
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
              }`}
            />
            {errors.date && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={handleCancel}
            className={`px-6 py-2 border rounded-lg font-medium transition-colors duration-200 ${
              isDarkMode
                ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
          >
            Actualizar Movimiento
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditMovement;
