# Mi Presupuesto - Gestor de Gastos Personales

Una aplicación web desarrollada en React para gestionar gastos e ingresos personales de manera intuitiva y eficiente.

## 🚀 Características

- **Gestión de Movimientos**: Registra ingresos y gastos con descripción, categoría, monto y fecha
- **Filtros y Búsqueda**: Filtra movimientos por tipo, categoría, rango de fechas o monto
- **Ordenamiento**: Ordena movimientos por fecha o monto (ascendente/descendente)
- **Resumen Financiero**: Visualiza totales, balance y distribución de gastos por categoría
- **Tema Oscuro**: Interfaz adaptable con modo claro y oscuro
- **Persistencia Local**: Los datos se guardan automáticamente en localStorage
- **Responsive Design**: Interfaz optimizada para dispositivos móviles y desktop

## 🛠️ Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de construcción rápida
- **React Router DOM** - Enrutamiento de aplicaciones React
- **Tailwind CSS** - Framework de CSS utilitario
- **Chart.js** - Biblioteca para gráficos (próximamente)
- **Formik + Yup** - Manejo de formularios y validaciones (próximamente)

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   └── Layout.jsx      # Layout principal con navegación
├── context/            # Contextos de React
│   └── ThemeContext.jsx # Contexto para tema oscuro/claro
├── data/               # Datos y constantes
│   └── movements.js    # Datos mockeados y categorías
├── hooks/              # Hooks personalizados
│   ├── useLocalStorage.js # Hook para localStorage
│   └── useMovements.js    # Hook para gestión de movimientos
├── pages/              # Páginas de la aplicación
│   ├── MovementsList.jsx  # Lista de movimientos
│   ├── NewMovement.jsx    # Formulario nuevo movimiento
│   ├── EditMovement.jsx   # Formulario editar movimiento
│   ├── Summary.jsx        # Resumen financiero
│   └── Settings.jsx       # Configuraciones
├── utils/              # Utilidades
│   ├── formatters.js   # Funciones de formateo
│   └── validators.js   # Funciones de validación
├── App.jsx             # Componente principal
└── main.jsx            # Punto de entrada
```

## 🚀 Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd mi-presupuesto
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

## 📋 Funcionalidades Implementadas

### ✅ Primera Entrega (16/10/2024)

- [x] Estructura base del proyecto React con Vite
- [x] Configuración de routing con React Router DOM
- [x] Layout principal con header y navegación
- [x] Tema oscuro/claro funcional
- [x] Vista de listado de movimientos con datos mockeados
- [x] Filtros y búsqueda básicos
- [x] Formularios de alta y edición de movimientos
- [x] Validaciones de formularios
- [x] Persistencia en localStorage
- [x] Vista de resumen con estadísticas
- [x] Página de ajustes con limpieza de datos
- [x] Estructura de carpetas organizada
- [x] Hooks personalizados para gestión de estado

### 🔄 Próximas Entregas

- [ ] Gráficos con Chart.js (distribución por categoría, evolución mensual)
- [ ] Mejoras en validaciones con Formik + Yup
- [ ] Exportación de datos
- [ ] Categorías personalizables
- [ ] Presupuestos por categoría
- [ ] Notificaciones y alertas

## 🎯 Rutas de la Aplicación

| Ruta | Descripción |
|------|-------------|
| `/` | Lista de movimientos con filtros |
| `/nuevo` | Formulario para agregar movimiento |
| `/editar/:id` | Formulario para editar movimiento |
| `/resumen` | Resumen financiero y estadísticas |
| `/ajustes` | Configuraciones y gestión de datos |

## 👥 Equipo de Desarrollo

- **jpaterno11** - Estructura base, componentes principales, routing
- **elPepeSech777** - Utilidades, validaciones, mejoras de código

## 📝 Notas de Desarrollo

- Los datos se persisten automáticamente en localStorage
- El tema oscuro se mantiene entre sesiones
- Validaciones en tiempo real en formularios
- Interfaz responsive para todos los dispositivos
- Código organizado siguiendo buenas prácticas de React

## 🔧 Scripts Disponibles

- `npm run dev` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter de ESLint

## 📄 Licencia

Este proyecto es parte de un trabajo práctico académico.