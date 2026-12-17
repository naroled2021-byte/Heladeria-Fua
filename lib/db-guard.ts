// Heladería Fua salió de una copia de La Reina Helados, que está en producción.
// Este bloqueo impide que Fua se conecte por error a la base de datos real de La Reina
// (por ejemplo, si alguien copia su .env a esta carpeta). Si la conexión apunta ahí,
// la app y el seed se niegan a arrancar.
const LA_REINA_DB_HOSTS = ["ep-royal-cake-awffzuac"];

export function assertNotLaReinaDatabase() {
  const urls = [process.env.DATABASE_URL, process.env.DATABASE_URL_UNPOOLED];
  for (const url of urls) {
    if (url && LA_REINA_DB_HOSTS.some((host) => url.includes(host))) {
      throw new Error(
        "BLOQUEADO: DATABASE_URL apunta a la base de datos de producción de La Reina Helados. " +
          "Heladería Fua debe usar su propia base (proyecto Neon Heladeria-Fua)."
      );
    }
  }
}
