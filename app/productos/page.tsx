"use client";

import { useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export default function ProductosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showProducts, setShowProduct] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // para estados de paginacion
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8; //cantidad de elmentos por pagina

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Error al cargar productos");
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // buscar productos por título
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  //   para agregar la logica de paginacion
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // para cambiar de pagina
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // reset a paginacion al buscar
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-600">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4">Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Error: {error}</p>
        <Button onClick={() => window.location.reload()}>
          Intentar de nuevo
        </Button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* titulo y boton (ocultar mostrar)*/}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Nuestros Productos (
          {currentProducts.length > 0
            ? `${indexOfFirstProduct + 1}-${Math.min(indexOfLastProduct, filteredProducts.length)} de ${filteredProducts.length}`
            : "0"}
          )
        </h1>
        <Button onClick={() => setShowProduct(!showProducts)}>
          {showProducts ? "Ocultar productos" : "Mostrar Productos"}
        </Button>
      </div>

      {/* Barra de busqueda */}
      <div className="mb-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar por nombre de producto..."
        />
        {searchTerm && (
          <p className="text-sm text-gray-500 mt-2">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>
        )}
      </div>

      {/* caja de productos */}
      {showProducts && (
        <>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No se encontraron productos
              </p>
              <p className="text-gray-400 text-sm">Intenta con otra búsqueda</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {currentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    title={product.title}
                    price={product.price}
                    image={product.image}
                    description={product.description}
                  />
                ))}
              </div>

              {/* Paginación */}
              {totalPages > 1 && (
                <>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                  <div className="text-center text-sm text-gray-500 mt-4">
                    Mostrando {indexOfFirstProduct + 1} -{" "}
                    {Math.min(indexOfLastProduct, filteredProducts.length)} de{" "}
                    {filteredProducts.length} productos
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
