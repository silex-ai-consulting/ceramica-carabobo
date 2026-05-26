import type { Distributor } from "@/data/catalog/types";

export const distributors: Distributor[] = [
  {
    id: "porcemetal-valencia",
    name: "Porcemetal C.A.",
    state: "Carabobo",
    city: "Valencia",
    address: "Av. Carlos Sanda, calle 138, Valencia.",
    phone: "0414-7517209",
    locationHint: "Cómo llegar",
    source: "real-site"
  },
  {
    id: "valcro-colorados",
    name: "Valcro Los Colorados, C.A.",
    state: "Carabobo",
    city: "Valencia",
    address: "Calle 112 Guzmán Blanco, Urb. Los Colorados, Valencia.",
    phone: "0241-8586685",
    locationHint: "5XVR+F5G Valencia, Carabobo",
    source: "real-site"
  },
  {
    id: "ceramioferta",
    name: "Ceramioferta, C.A.",
    state: "Carabobo",
    city: "Valencia",
    address: "Av. Lisandro Alvarado No. 105-101, sector Galpón 3 y 4, Valencia.",
    phone: "0424-4303198",
    locationHint: "Zona La Guacamaya",
    source: "real-site"
  },
  {
    id: "la-feria-ceramica",
    name: "La Feria de la Cerámica C.A.",
    state: "Carabobo",
    city: "Valencia",
    address: "Av. Lisandro Alvarado, local No. 114-89, sector La Guacamaya, Valencia.",
    phone: "0241-8357473 / 0241-8356667",
    locationHint: "Av. Lisandro Alvarado",
    source: "real-site"
  },
  {
    id: "epa-falcon",
    name: "Ferretería EPA, C.A.",
    state: "Falcón",
    city: "Punto Fijo",
    address: "C.C. Las Virtudes, Punto Fijo, estado Falcón.",
    phone: "0414-4371599",
    locationHint: "C.C. Las Virtudes",
    source: "real-site"
  },
  {
    id: "centro-ceramico-garcia",
    name: "Centro Cerámico García I C.A.",
    state: "Distrito Capital",
    city: "Caracas",
    address: "Av. San Martín, Albañales a Cruz de La Vega, parroquia San Juan, Caracas.",
    phone: "0414-2088098 / 0424-1869496 / 0212-4812972",
    locationHint: "F3XF+67J Caracas",
    source: "real-site"
  },
  {
    id: "carabobo-center-tachira",
    name: "Cerámicas Carabobo Center C.A.",
    state: "Táchira",
    city: "San Cristóbal",
    address: "Carrera 6 Bis No. 3-80, diagonal al Diario La Nación, San Cristóbal.",
    phone: "0424-7337270 / 0276-3479232 / 0276-3480401",
    locationHint: "QQ58+GHG San Cristóbal",
    source: "real-site"
  },
  {
    id: "distribuidora-ceramicas-lara",
    name: "Distribuidora de Cerámicas",
    state: "Lara",
    city: "Barquisimeto",
    address: "Carrera 23, esquina calle 31, Barquisimeto.",
    phone: "0424-5058058 / 0251-2331987",
    locationHint: "Centro de Barquisimeto",
    source: "real-site"
  },
  {
    id: "ceramicas-el-tambor",
    name: "Cerámicas El Tambor C.A.",
    state: "Miranda",
    city: "Los Teques",
    address: "Urb. Industrial El Tambor, sector Las Lomitas, Los Teques.",
    phone: "0212-3225982 / 0212-3217986",
    locationHint: "Carr. Panamericana",
    source: "real-site"
  },
  {
    id: "mundo-ceramico-principal",
    name: "Mundo Cerámico Principal, C.A.",
    state: "Bolívar",
    city: "Ciudad Guayana",
    address: "Av. Manuel Piar, Urb. Primero de Mayo, Ciudad Guayana.",
    phone: "0414-3860199 / 0286-9344352",
    locationHint: "Urb. Primero de Mayo",
    source: "real-site"
  }
];

export const distributorStates = Array.from(new Set(distributors.map((item) => item.state))).sort();
