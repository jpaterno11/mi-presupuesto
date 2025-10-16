import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useMovements } from '../hooks/useMovements';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { clearAllMovements } = useMovements();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleClearData = () => {
    clearAllMovements();
    setShowConfirmDialog(false);
  };

  return (
    <div className={`max-w-2xl mx-auto transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-800' : 'bg-white'
    } rounded-lg p-6`}>
      <h2 className="text-2xl font-bold mb-6">Ajustes</h2>
      
      <div className="space-y-8">
        {/* Configuración de tema */}
        <div className={`p-6 rounded-lg border transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gray-700 border-gray-600' 
            : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className="text-lg font-semibold mb-4">Apariencia</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Tema Oscuro</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Activar o desactivar el modo oscuro
              </p>
            </div>
            
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                isDarkMode ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                  isDarkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Gestión de datos */}
        <div className={`p-6 rounded-lg border transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gray-700 border-gray-600' 
            : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className="text-lg font-semibold mb-4">Gestión de Datos</h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-red-600 dark:text-red-400">
                Limpiar Todos los Datos
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Esta acción eliminará permanentemente todos los movimientos registrados. 
                Esta acción no se puede deshacer.
              </p>
              
              <button
                onClick={() => setShowConfirmDialog(true)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Limpiar Datos
              </button>
            </div>
          </div>
        </div>

        {/* Información de la aplicación */}
        <div className={`p-6 rounded-lg border transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-gray-700 border-gray-600' 
            : 'bg-gray-50 border-gray-200'
        }`}>
          <h3 className="text-lg font-semibold mb-4">Información</h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Versión:</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Desarrollado por:</span>
              <span>Equipo Mi Presupuesto</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Tecnologías:</span>
              <span>React + Vite</span>
            </div>
          </div>
        </div>
      </div>

      {/* Diálogo de confirmación */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`max-w-md w-full mx-4 rounded-lg p-6 transition-colors duration-300 ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h3 className="text-lg font-semibold mb-4 text-red-600 dark:text-red-400">
              Confirmar Eliminación
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              ¿Estás seguro de que quieres eliminar todos los movimientos? 
              Esta acción no se puede deshacer.
            </p>
            
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className={`px-4 py-2 border rounded-lg font-medium transition-colors duration-200 ${
                  isDarkMode
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Cancelar
              </button>
              <button
                onClick={handleClearData}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors duration-200"
              >
                Eliminar Todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
