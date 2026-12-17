// Productos de Heladería FUUA. PRECIOS DE EJEMPLO: se reemplazan por los reales desde
// Admin > Productos. Los nombres "Kilo", "1/2 Kilo", "1/4 Kilo", "Paquete Cucuruchos x3" y
// "Paquete Vasitos x5" tienen que quedar así: son los formatos que muestra Autoservicio.
export const FUUA_CATEGORIES = ["Helado para llevar", "Cucuruchos", "Vasitos", "Especiales FUUA", "Bebidas"];

export const FUUA_PRODUCTS: {
  name: string;
  category: string;
  price: number;
  maxFlavors: number; // 0 = no se eligen gustos
  showInCounter: boolean;
}[] = [
  { name: "Kilo", category: "Helado para llevar", price: 20000, maxFlavors: 4, showInCounter: true },
  { name: "1/2 Kilo", category: "Helado para llevar", price: 11000, maxFlavors: 3, showInCounter: true },
  { name: "1/4 Kilo", category: "Helado para llevar", price: 6500, maxFlavors: 3, showInCounter: true },
  { name: "Paquete Cucuruchos x3", category: "Helado para llevar", price: 1500, maxFlavors: 0, showInCounter: true },
  { name: "Paquete Vasitos x5", category: "Helado para llevar", price: 1200, maxFlavors: 0, showInCounter: true },
  { name: "Cucurucho 1 bocha", category: "Cucuruchos", price: 3000, maxFlavors: 1, showInCounter: true },
  { name: "Cucurucho 2 bochas", category: "Cucuruchos", price: 4200, maxFlavors: 2, showInCounter: true },
  { name: "Cucurucho 3 bochas", category: "Cucuruchos", price: 5200, maxFlavors: 3, showInCounter: true },
  { name: "Vasito 1 bocha", category: "Vasitos", price: 2800, maxFlavors: 1, showInCounter: true },
  { name: "Vasito 2 bochas", category: "Vasitos", price: 3800, maxFlavors: 2, showInCounter: true },
  { name: "Vasito 3 bochas", category: "Vasitos", price: 4800, maxFlavors: 3, showInCounter: true },
  { name: "Copa FUUA", category: "Especiales FUUA", price: 6500, maxFlavors: 3, showInCounter: true },
  { name: "Banana split", category: "Especiales FUUA", price: 7000, maxFlavors: 3, showInCounter: true },
  { name: "Milkshake", category: "Especiales FUUA", price: 5000, maxFlavors: 1, showInCounter: true },
  { name: "Agua mineral 500ml", category: "Bebidas", price: 1500, maxFlavors: 0, showInCounter: true },
  { name: "Gaseosa 500ml", category: "Bebidas", price: 2000, maxFlavors: 0, showInCounter: true },
];
