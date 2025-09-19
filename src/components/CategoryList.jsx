import { useState } from "react";

const categoriesData = [
  { id: 1, name: "Ropa", image: "/img/ropa.jpg" },
  { id: 2, name: "Electrónica", image: "/img/electronica.jpg" },
  { id: 3, name: "Muebles", image: "/img/muebles.jpg" },
  { id: 4, name: "Zapatos", image: "/img/zapatos.jpg" },
  { id: 5, name: "Accesorios", image: "/img/accesorios.jpg" },
  { id: 6, name: "Bolsos", image: "/img/bolsos.jpg" },
  { id: 7, name: "Deportes", image: "/img/deportes.jpg" },
  { id: 8, name: "Electrodomésticos", image: "/img/electrodomesticos.jpg" },
];

export default function CategoryList() {
  const [categories, setCategories] = useState(categoriesData);
  const [filtered, setFiltered] = useState(categoriesData);
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (search.length < 2) return;
    const results = categories.filter((cat) =>
      cat.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
  };

  const handleClear = () => {
    setSearch("");
    setFiltered(categories);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Listado de Categorías</h1>

      <div className="flex justify-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Buscar categoría (mínimo 2 caracteres)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-64 focus:outline-none focus:ring focus:ring-blue-400"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Buscar
        </button>
        <button
          onClick={handleClear}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Limpiar
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((cat) => (
          <div
            key={cat.id}
            className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col items-center"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-32 object-cover rounded mb-3"
            />
            <h2 className="text-lg font-semibold text-center">{cat.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
