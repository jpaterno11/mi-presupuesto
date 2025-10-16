import { useMovements } from '../hooks/useMovements';
import { useTheme } from '../context/ThemeContext';

const Summary = () => {
  const { isDarkMode } = useTheme();
  const { allMovements, totals } = useMovements();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  // Calcular gastos por categoría
  const expensesByCategory = allMovements
    .filter(movement => movement.type === 'gasto')
    .reduce((acc, movement) => {
      const category = movement.category;
      acc[category] = (acc[category] || 0) + movement.amount;
      return acc;
    }, {});

  // Calcular evolución mensual
  const monthlyEvolution = allMovements.reduce((acc, movement) => {
    const date = new Date(movement.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!acc[monthKey]) {
      acc[monthKey] = { ingresos: 0, gastos: 0, balance: 0 };
    }
    
    if (movement.type === 'ingreso') {
      acc[monthKey].ingresos += movement.amount;
    } else {
      acc[monthKey].gastos += movement.amount;
    }
    
    acc[monthKey].balance = acc[monthKey].ingresos - acc[monthKey].gastos;
    
    return acc;
  }, {});

  const monthlyData = Object.entries(monthlyEvolution)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      ...data
    }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Resumen Financiero</h2>

      {/* Totales generales */}
      <div className={`rounded-lg p-6 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4">Resumen General</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${
            isDarkMode ? 'bg-green-900' : 'bg-green-100'
          }`}>
            <h4 className="text-sm font-medium text-green-600">Total Ingresos</h4>
            <p className="text-2xl font-bold text-green-700">
              {formatCurrency(totals.ingresos)}
            </p>
          </div>
          
          <div className={`p-4 rounded-lg ${
            isDarkMode ? 'bg-red-900' : 'bg-red-100'
          }`}>
            <h4 className="text-sm font-medium text-red-600">Total Gastos</h4>
            <p className="text-2xl font-bold text-red-700">
              {formatCurrency(totals.gastos)}
            </p>
          </div>
          
          <div className={`p-4 rounded-lg ${
            totals.balance >= 0 
              ? isDarkMode ? 'bg-blue-900' : 'bg-blue-100'
              : isDarkMode ? 'bg-orange-900' : 'bg-orange-100'
          }`}>
            <h4 className={`text-sm font-medium ${
              totals.balance >= 0 ? 'text-blue-600' : 'text-orange-600'
            }`}>
              Balance
            </h4>
            <p className={`text-2xl font-bold ${
              totals.balance >= 0 ? 'text-blue-700' : 'text-orange-700'
            }`}>
              {formatCurrency(totals.balance)}
            </p>
          </div>
        </div>
      </div>

      {/* Gastos por categoría */}
      <div className={`rounded-lg p-6 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4">Gastos por Categoría</h3>
        
        {Object.keys(expensesByCategory).length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No hay gastos registrados</p>
        ) : (
          <div className="space-y-3">
            {Object.entries(expensesByCategory)
              .sort(([,a], [,b]) => b - a)
              .map(([category, amount]) => {
                const percentage = totals.gastos > 0 ? (amount / totals.gastos) * 100 : 0;
                return (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize">{category}</span>
                        <span className="font-medium">{formatCurrency(amount)}</span>
                      </div>
                      <div className={`w-full rounded-full h-2 ${
                        isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                      }`}>
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {percentage.toFixed(1)}% del total
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* Evolución mensual */}
      <div className={`rounded-lg p-6 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4">Evolución Mensual</h3>
        
        {monthlyData.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No hay datos para mostrar</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className={`${
                isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
              }`}>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Mes
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Ingresos
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Gastos
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody className={`divide-y ${
                isDarkMode ? 'divide-gray-700 bg-gray-800' : 'divide-gray-200 bg-white'
              }`}>
                {monthlyData.map(({ month, ingresos, gastos, balance }) => (
                  <tr key={month} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      {new Date(month + '-01').toLocaleDateString('es-AR', { 
                        year: 'numeric', 
                        month: 'long' 
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600 dark:text-green-400">
                      {formatCurrency(ingresos)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-600 dark:text-red-400">
                      {formatCurrency(gastos)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      balance >= 0 
                        ? 'text-blue-600 dark:text-blue-400' 
                        : 'text-orange-600 dark:text-orange-400'
                    }`}>
                      {formatCurrency(balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Estadísticas adicionales */}
      <div className={`rounded-lg p-6 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-lg font-semibold mb-4">Estadísticas</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {allMovements.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Movimientos
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {allMovements.filter(m => m.type === 'ingreso').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Ingresos
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {allMovements.filter(m => m.type === 'gasto').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Gastos
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {Object.keys(expensesByCategory).length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Categorías Usadas
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
