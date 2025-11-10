# CV Angular Frontend

Aplicación web desarrollada en Angular 19 para la visualización de información de currículum vitae.

## Características

- **Visualización de perfil profesional**: Información personal, foto y descripción profesional
- **Experiencia laboral**: Lista de experiencias con detalles de empresa, cargo y periodo
- **Educación**: Historial académico con instituciones y títulos obtenidos
- **Habilidades**: Presentación visual de competencias técnicas y profesionales
- **Diseño responsivo**: Interfaz adaptable a diferentes dispositivos

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Encabezado con navegación
│   │   ├── profile/         # Sección de perfil
│   │   ├── experience/      # Experiencia laboral
│   │   ├── education/       # Formación académica
│   │   └── skills/          # Habilidades
│   ├── models/              # Interfaces TypeScript
│   ├── services/            # Servicios de datos
│   └── app.ts               # Componente principal
```

## Tecnologías

- **Angular 19**: Framework principal
- **TypeScript**: Lenguaje de programación
- **CSS**: Estilos personalizados
- **Standalone Components**: Arquitectura moderna de Angular

## Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
ng serve

# Compilar para producción
ng build
```

La aplicación estará disponible en `http://localhost:4200/`

## Componentes Principales

### HeaderComponent
Encabezado con navegación y diseño responsivo.

### ProfileComponent
Muestra información personal con foto y descripción profesional.

### ExperienceComponent
Lista experiencias laborales con empresa, cargo, periodo y responsabilidades.

### EducationComponent
Presenta historial académico con instituciones, títulos y años.

### SkillsComponent
Visualiza habilidades técnicas y profesionales organizadas.

## Servicios

### CvDataService
Proporciona datos del CV de forma centralizada mediante observables para una gestión reactiva.
