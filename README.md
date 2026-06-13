# 🧵 Costura Creativa - Aplicación Web Angular

![Angular](https://img.shields.io/badge/Angular-17+-DD0031?logo=angular&logoColor=white)
![Material Design](https://img.shields.io/badge/Material-Design-blue?logo=material-design)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Aplicación web profesional y responsive para un taller de costura llamado **"Costura Creativa"**. Desarrollada con **Angular 17+** usando componentes standalone, **Angular Material** para la interfaz, y todas las mejores prácticas modernas de desarrollo.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Funcionalidades](#funcionalidades)
- [Personalización](#personalización)
- [Contribución](#contribución)

## ✨ Características

- ✅ **Angular 17+ Standalone Components** - Arquitectura moderna sin módulos
- ✅ **Angular Material** - Componentes UI profesionales y accesibles
- ✅ **Responsive Design** - Funciona perfectamente en móvil, tablet y escritorio
- ✅ **Formularios Reactivos** - Con validaciones complejas
- ✅ **Gestión de Estado** - Con servicios y RxJS
- ✅ **LocalStorage** - Persistencia de datos en el navegador
- ✅ **Galería Interactiva** - Con lightbox y filtros
- ✅ **Calendario** - Para reservas de citas
- ✅ **Botón flotante WhatsApp** - Comunicación directa
- ✅ **Animaciones Suaves** - Transiciones y efectos
- ✅ **Paleta de colores elegante** - Beige, madera y acentos dorados
- ✅ **SEO friendly** - Estructura semántica HTML5
- ✅ **Código comentado** - En español y bien documentado

## 🛠️ Requisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18+ ([Descargar](https://nodejs.org/))
- **npm** 9+ (incluido con Node.js)
- **Angular CLI** 17+ (instalar globalmente)

### Verificar instalación:

```bash
node --version
npm --version
ng version
```

## 📦 Instalación

### 1. Clonar o descargar el proyecto

```bash
# Si está en un repositorio Git
git clone https://github.com/tuusuario/costura-creativa.git
cd costura-creativa

# O si está como archivo comprimido
unzip costura-creativa.zip
cd costura-creativa
```

### 2. Instalar dependencias

```bash
npm install
```

Esto instalará todas las dependencias necesarias incluyendo:
- Angular 17+
- Angular Material
- RxJS
- TypeScript

### 3. Instalar Angular CLI (si no está instalado)

```bash
npm install -g @angular/cli@17
```

## 🚀 Uso

### Ejecutar en desarrollo

```bash
# Opción 1: Comando estándar
npm start

# Opción 2: Con auto-reload
ng serve --open

# Opción 3: Comando personalizado
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:4200`

### Compilar para producción

```bash
# Construcción optimizada
npm run build:prod

# Los archivos compilados estarán en la carpeta 'dist/costura-creativa'
```

### Ejecutar pruebas

```bash
npm test
```

## 📁 Estructura del Proyecto

```
costura-creativa/
├── src/
│   ├── app/
│   │   ├── models/                    # Interfaces TypeScript
│   │   │   ├── servicio.model.ts
│   │   │   ├── cita.model.ts
│   │   │   ├── presupuesto.model.ts
│   │   │   └── imagen-galeria.model.ts
│   │   │
│   │   ├── services/                  # Servicios Angular
│   │   │   ├── servicios.service.ts
│   │   │   ├── citas.service.ts
│   │   │   ├── presupuestos.service.ts
│   │   │   └── galeria.service.ts
│   │   │
│   │   ├── components/                # Componentes compartidos
│   │   │   ├── navbar/
│   │   │   ├── footer/
│   │   │   └── whatsapp-button/
│   │   │
│   │   ├── pages/                     # Páginas principales
│   │   │   ├── inicio/
│   │   │   ├── servicios/
│   │   │   ├── galeria/
│   │   │   ├── presupuesto/
│   │   │   ├── reservas/
│   │   │   └── contacto/
│   │   │
│   │   ├── app.routes.ts              # Definición de rutas
│   │   ├── app.config.ts              # Configuración de la app
│   │   ├── app.component.ts           # Componente raíz
│   │   ├── app.component.html
│   │   └── app.component.css
│   │
│   ├── environments/                  # Variables de entorno
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   │
│   ├── styles.css                     # Estilos globales
│   ├── main.ts                        # Punto de entrada
│   ├── index.html                     # HTML principal
│   └── favicon.ico
│
├── angular.json                       # Configuración de Angular CLI
├── tsconfig.json                      # Configuración de TypeScript
├── package.json                       # Dependencias del proyecto
├── README.md                          # Este archivo
├── .gitignore
└── ...
```

## 🎯 Funcionalidades

### 📄 Páginas Disponibles

#### 1. **Inicio** (`/`)
- Hero section con CTA principal
- Servicios destacados
- Trabajos recientes
- Beneficios del taller
- Sección de llamada a la acción

#### 2. **Servicios** (`/servicios`)
- Listado completo de servicios
- Filtrado por categoría (arreglos, costuras, reparaciones, confección)
- Cards con detalles, precios y tiempos de entrega
- Enlace directo a presupuesto y reservas

#### 3. **Galería** (`/galeria`)
- Mosaico de trabajos realizados
- Filtros por categoría (vestidos, pantalones, chaquetas, etc.)
- Lightbox interactivo con navegación
- Comparativa antes/después (en algunos trabajos)

#### 4. **Solicitar Presupuesto** (`/presupuesto`)
- Formulario completo con validaciones
- Carga de fotos
- Guardado en localStorage
- Confirmación de envío

#### 5. **Reservar Cita** (`/reservas`)
- Calendario para seleccionar fechas
- Horarios disponibles
- Selección de servicio
- Confirmación de reserva

#### 6. **Contacto** (`/contacto`)
- Formulario de contacto
- Información de ubicación, teléfono, email
- Horarios de atención
- Botones para llamar/email/WhatsApp
- Mapa (placeholder)
- Preguntas frecuentes

### 🔧 Características Técnicas

- **Formularios Reactivos** - FormBuilder, Validators
- **HTTP Client** - Preparado para conectar a API REST
- **RxJS Observables** - Manejo reactivo de datos
- **Material Design** - Componentes profesionales
- **Material DatePicker** - Para selección de fechas
- **LocalStorage** - Persistencia de citas y presupuestos
- **Animaciones** - Transiciones suaves
- **Routing** - Navegación cliente-side

## 🎨 Personalización

### Cambiar Nombre del Taller

Edita los archivos y reemplaza "Costura Creativa" por tu nombre:

1. `src/app/app.component.ts` - `title`
2. `src/app/components/navbar/navbar.component.ts` - `nombreTaller`
3. `src/app/components/footer/footer.component.ts` - `nombreTaller`

### Cambiar Colores

Edita `src/styles.css` - Variables CSS:

```css
:root {
  --color-primary: #8b4513;         /* Marrón primario */
  --color-primary-dark: #a0522d;    /* Marrón oscuro */
  --color-accent: #d4af37;          /* Dorado */
  /* ... más colores */
}
```

### Cambiar Información de Contacto

Edita los componentes:

- `src/app/components/footer/footer.component.ts`
- `src/app/components/whatsapp-button/whatsapp-button.component.ts`
- `src/app/pages/contacto/contacto.component.ts`

### Cambiar Información de Servicios

Edita `src/app/services/servicios.service.ts` - Array `servicios`

### Cambiar Imágenes de Galería

Edita `src/app/services/galeria.service.ts` - Array `imagenes`

Las URLs actuales usan Unsplash. Reemplaza con tus propias imágenes.

### Conectar a Backend Real

1. Edita `src/environments/environment.ts`:
   ```typescript
   apiUrl: 'https://tu-api.com/api'
   ```

2. En cada servicio, descomenta las líneas con `http.get()`, `http.post()`, etc.

## 📱 Responsive Breakpoints

```css
Desktop:  ≥ 1024px
Tablet:   600px - 1023px
Mobile:   < 600px
```

## 🔒 Variables de Entorno

El proyecto usa dos archivos de configuración:

- `src/environments/environment.ts` - Desarrollo
- `src/environments/environment.prod.ts` - Producción

Personaliza según tus necesidades.

## 🎭 Temas y Estilos

### Tipografía
- **Títulos**: Playfair Display (serif elegante)
- **Cuerpo**: Lato (sans-serif limpia)

### Paleta de Colores
- **Primario**: Marrón (#8b4513)
- **Secundario**: Madera (#a0522d)
- **Acento**: Dorado (#d4af37)
- **Fondo**: Beige claro (#faf8f3)

## 🚢 Deployment

### Desplegable en Vercel

```bash
npm install -g vercel
npm run build:prod
vercel
```

### Desplegable en Netlify

```bash
npm run build:prod
# Arrastra la carpeta 'dist/costura-creativa' a Netlify
```

### Desplegable en GitHub Pages

```bash
npm install --save-dev angular-cli-ghpages
npm run build:prod -- --base-href=/costura-creativa/
npx ngh
```

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-feature`)
3. Commit tus cambios (`git commit -am 'Agrega nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Abre un Pull Request

## ❓ FAQ

### ¿Cómo cambiar el idioma a inglés?
Edita los textos en los componentes HTML. Para textos dinámicos, usa `i18n` de Angular.

### ¿Cómo agregar más servicios?
Edita el array en `servicios.service.ts` siguiendo la estructura del modelo `Servicio`.

### ¿Cómo integrar un backend real?
Descomenta las llamadas HTTP en los servicios y configura tu API en `environment.ts`.

### ¿Cómo agregar autenticación?
Crea un servicio de autenticación y usa Guards de Angular en las rutas.

## 📞 Soporte

Para preguntas o problemas:

1. Revisa la [documentación oficial de Angular](https://angular.io/)
2. Revisa la [documentación de Material](https://material.angular.io/)
3. Crea un issue en el repositorio

## 📚 Recursos Útiles

- [Angular Docs](https://angular.io/docs)
- [Angular Material](https://material.angular.io/)
- [TypeScript](https://www.typescriptlang.org/)
- [RxJS](https://rxjs.dev/)
- [Material Design](https://material.io/design)

---

**¡Gracias por usar Costura Creativa!** 🧵✨

Hecho con ❤️ para pequeños negocios y emprendimientos.

**Última actualización**: 2024 | **Versión**: 1.0.0
