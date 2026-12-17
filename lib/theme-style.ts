// Los colores elegidos en Configuración > Apariencia pisan los de globals.css.
// La barra lateral no se toca: es fucsia de marca, con texto e ítem activo en blanco.
// En modo oscuro solo se aplica el color principal: secundario y acento suelen ser tonos
// claros, y sobre fondo oscuro dejarían texto ilegible.
export function buildThemeStyleTag(theme: { primaryColor: string; secondaryColor: string; accentColor: string }) {
  const primary = `
    --primary: ${theme.primaryColor};
    --ring: ${theme.primaryColor};
    --chart-1: ${theme.primaryColor};
  `;
  const light = `
    --secondary: ${theme.secondaryColor};
    --accent: ${theme.accentColor};
  `;
  return `:root { ${primary} ${light} } .dark { ${primary} }`;
}
