# 🚀 Guía Rápida de Inicio

## Primeros pasos

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar la aplicación en desarrollo
```bash
npm start
```
O alternativamente:
```bash
ng serve --open
```

La aplicación se abrirá automáticamente en `http://localhost:4200`

### 3. ¡Listo!
Ya puedes navegar por todas las páginas:
- **Inicio**: http://localhost:4200
- **Servicios**: http://localhost:4200/servicios
- **Galería**: http://localhost:4200/galeria
- **Presupuesto**: http://localhost:4200/presupuesto
- **Reservas**: http://localhost:4200/reservas
- **Contacto**: http://localhost:4200/contacto

## Comandos útiles

```bash
# Desarrollo
npm start                 # Inicia servidor de desarrollo
npm run dev             # Con auto-reload

# Producción
npm run build           # Compila para producción
npm run build:prod      # Igual que anterior

# Testing
npm test                # Ejecuta pruebas
npm run lint            # Analiza el código

# Otros
ng serve --port 4300    # En puerto diferente
ng generate component   # Genera nuevo componente
```

## Personalización rápida

### Cambiar nombre del taller
1. Abre: `src/app/app.component.ts`
2. Línea 18: `title = 'Costura Creativa'` → tu nombre
3. Abre: `src/app/components/navbar/navbar.component.ts`
4. Línea 14: `nombreTaller = 'Costura Creativa'` → tu nombre

### Cambiar colores
1. Abre: `src/styles.css`
2. Busca: `:root { /* variables CSS */`
3. Modifica los colores:
   - `--color-primary`: Color principal
   - `--color-accent`: Color de destacado

### Cambiar información de contacto
1. Abre: `src/app/components/footer/footer.component.ts`
2. Modifica: `telefono`, `email`, `direccion`
3. Abre: `src/app/components/whatsapp-button/whatsapp-button.component.ts`
4. Modifica: `numeroTaller`

## Solución de problemas

### "ng command not found"
Instala Angular CLI globalmente:
```bash
npm install -g @angular/cli@17
```

### "Port 4200 is already in use"
Usa otro puerto:
```bash
ng serve --port 4300
```

### "Module not found"
Asegúrate de haber instalado las dependencias:
```bash
npm install
```

### Errores de Material Design
Asegúrate que Angular Material está instalado:
```bash
npm install @angular/material @angular/cdk
```

## Estructura de carpetas importantes

```
src/
├── app/
│   ├── components/     → Componentes reutilizables (navbar, footer)
│   ├── pages/          → Páginas principales de la app
│   ├── services/       → Servicios y lógica de negocio
│   ├── models/         → Interfaces TypeScript
│   └── app.routes.ts   → Definición de rutas
├── styles.css          → Estilos globales
└── index.html          → HTML principal
```

## Próximos pasos

1. **Personaliza los datos**: Cambia servicios, galería, información
2. **Agrega tu logo**: Coloca un logo en `src/assets/`
3. **Conecta con un backend**: Actualiza URLs en `environment.ts`
4. **Despliega**: Usa Vercel, Netlify o tu servidor preferido

## Recursos

- **Documentación completa**: Ver `README.md`
- **Angular Oficial**: https://angular.io/
- **Material Design**: https://material.angular.io/
- **TypeScript**: https://www.typescriptlang.org/

## ¿Necesitas ayuda?

Revisa el README.md o consulta la documentación oficial de Angular.

---

¡Bienvenido a Costura Creativa! 🧵✨
