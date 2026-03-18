// Configuración centralizada de la marca y textos de la aplicación

export const BRAND_CONFIG = {
  // Información de la empresa
  company: {
    name: "Grupo LÓPEZ-ROSA",
    fullName: "Grupo LÓPEZ-ROSA",
    legalName: "Grupo LÓPEZ-ROSA",
    website: "https://lopezrosa.com",
    emailDomain: "lopezrosa.com",
  },

  // Información de la aplicación
  app: {
    name: "Portal RRHH",
    fullName: "Portal de Recursos Humanos",
    description: "Portal de Recursos Humanos para la gestión de colaboradores y vacaciones",
    version: "1.0.0",
    generator: "Angel Alpizar",
  },

  // URLs de recursos
  assets: {
    logo: "/logo-grupo-lopez-rosa.jpg",
    favicon: {
      light: "/favicon.png",
      dark: "/favicon.png",
      svg: "/favicon.png",
      apple: "/favicon.png",
    },
  },

  // Colores de la marca
  colors: {
    primary: "#E3785E",
    primaryDark: "#d46847",
    secondary: "#2C3E50",
    accent: "#3498DB",
    success: "#27AE60",
    warning: "#F39C12",
    error: "#E74C3C",
  },

  // Textos comunes
  texts: {
    login: {
      title: "Iniciar sesión",
      subtitle: "Ingresa tus credenciales para acceder al portal",
      emailPlaceholder: "Ingresa tu correo electrónico",
      passwordPlaceholder: "Ingresa tu contraseña",
    },
    dashboard: {
      title: "PORTAL RRHH",
      subtitle: "Gestión de equipo",
    },
    employees: {
      title: "Colaboradores",
      subtitle: "Gestiona tu equipo de trabajo",
    },
    vacations: {
      title: "Ausencias",
      subtitle: "Gestiona las solicitudes de ausencias",
    },
    birthdays: {
      title: "Calendario",
      subtitle: "Cumpleaños y Aniversarios laborales de la semana",
    },
    profile: {
      title: "Mi Perfil",
    },
  },

  // Departamentos predefinidos
  departments: [
    "Administración de Condominios",
    "Administración y Finanzas", 
    "Auditoría Interna",
    "Ciberseguridad y TI",
    "Comercialización",
    "Construcción",
    "Dirección General",
    "Financiamento Corporativo",
    "Oficialía de Cumplimiento",
    "Postventa",
    "Proyectos",
    "Recursos Humanos",
    "Ventas",
  ],

  // Motivos de ausencia predefinidos
  vacationReasons: [
    "Vacaciones",
    "Incapacidad Maternidad/Adopción",
    "Ausencia Paternidad/Adopción",
    "Enfermedad General (IMSS Y PARTICULAR)",
    "Fallecimiento de familiar",
    "Matrimonio",
  ],

  // Días festivos oficiales de México (Ley Federal del Trabajo)
  mexicanHolidays: [
    { name: "Año Nuevo", month: 1, day: 1, type: "fixed" },
    { name: "Constitución (Feb 5)", month: 2, day: 1, type: "monday" }, // 1er lunes de Feb
    { name: "Benito Juárez (Mar 21)", month: 3, day: 3, type: "monday" }, // 3er lunes de Mar
    { name: "Día del Trabajo", month: 5, day: 1, type: "fixed" },
    { name: "Independencia de México", month: 9, day: 16, type: "fixed" },
    { name: "Revolución Mexicana (Nov 20)", month: 11, day: 3, type: "monday" }, // 3er lunes de Nov
    { name: "Transmisión Poder Ejecutivo", month: 10, day: 1, type: "fixed", years: [2024, 2030, 2036, 2042] },
    { name: "Navidad", month: 12, day: 25, type: "fixed" },
  ],

  // Configuración de metadatos
  metadata: {
    title: "Portal RRHH - Grupo LÓPEZ-ROSA",
    description: "Portal de Recursos Humanos para la gestión de colaboradores y vacaciones",
    generator: "Angel Alpizar",
    themeColor: "#E3785E",
  },
} as const

export type BrandConfig = typeof BRAND_CONFIG