import { useEffect, useState } from "react";
import { Alert, CircularProgress, Pagination } from "@mui/material";
import { FavoriteBorder } from "@mui/icons-material";
import WishlistCard from "../../features/wishlist/components/WishlistCard";

import type { WishlistItemDTO } from "../../types/wishlist";
import type { BookDTO } from "../../types/book";
import { wishListPage } from "../../data/mockData";
import type { PageResponse } from "../../types/pageResponse";

const Wishlist = () => {
  // El backend usa páginas base 0; el componente Pagination de MUI usa base 1.
  const [page, setPage] = useState<number>(0);
  const [data, setData] = useState<PageResponse<WishlistItemDTO> | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<number | null>(null);

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewDetails = (book: BookDTO) => {
    // TODO:
    console.log("Ver detalles", book.id);
  };

  const handleRemove = async (item: WishlistItemDTO) => {
    setRemovingId(item.id);
  };

  useEffect(() => {
    setTimeout(() => {
      //just for testing
      setData(wishListPage);
      setLoading(false);
    }, 2000);
  }, []);

  const items = data?.content ?? [];

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <div className="bg-white border-b border-gray-200 text-center">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-4xl text-gray-900 mb-2">
            <h1 className="font-bold">
              Mi{" "}
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Wishlist
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Los libros que quieres leer, todos en un solo lugar
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <section className="space-y-6">
          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          {loading && !data ? (
            <div className="flex justify-center py-20">
              <CircularProgress sx={{ color: "#4f46e5" }} />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <FavoriteBorder sx={{ fontSize: 64 }} className="mb-4" />
              <p className="text-lg font-semibold text-gray-700">
                Tu wishlist está vacía
              </p>
              <p className="text-sm">
                Agrega libros desde la colección para verlos aquí.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500">
                {data?.totalElements}{" "}
                {data?.totalElements === 1 ? "libro" : "libros"} en tu wishlist
              </p>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity ${
                  loading ? "opacity-60" : ""
                }`}
              >
                {items.map((item) => (
                  <WishlistCard
                    key={item.id}
                    book={item.book}
                    removing={removingId === item.id}
                    onViewDetails={handleViewDetails}
                    onRemove={() => handleRemove(item)}
                  />
                ))}
              </div>

              {(data?.totalPages ?? 0) > 1 && (
                <div className="flex justify-center pt-4">
                  <Pagination
                    count={data?.totalPages}
                    page={page + 1}
                    onChange={handlePageChange}
                    shape="rounded"
                    sx={{
                      "& .MuiPaginationItem-root.Mui-selected": {
                        bgcolor: "#4f46e5",
                        color: "#fff",
                        "&:hover": { bgcolor: "#4338ca" },
                      },
                    }}
                  />
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default Wishlist;
