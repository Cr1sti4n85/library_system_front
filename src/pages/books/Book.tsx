import React, { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import type { SelectChangeEvent } from "@mui/material/Select";
import Select from "@mui/material/Select";
import { InputAdornment, Pagination, TextField } from "@mui/material";
import { Search, Sort } from "@mui/icons-material";
import { useDebouncedCallback } from "use-debounce";
import GenreFilter from "../../features/book/components/GenreFilter";
import BookCard from "../../features/book/components/BookCard";
import useGetBooks from "../../features/book/hooks/useGetBooks";
import useGenres from "../../features/book/hooks/useGenres";

const Book = () => {
  const { genresData } = useGenres();
  const [page, setPage] = useState<number>(0);
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
  const [sort, setSort] = useState<string>("");
  const [available, setAvailable] = useState<boolean | null>(null);
  const [availability, setAvailability] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const debounced = useDebouncedCallback((value: string) => {
    setSearchTerm(value);
  }, 1000);

  const { booksData } = useGetBooks({
    searchTerm: searchTerm || null,
    genreId: selectedGenreId,
    available: available,
  });
  const items = booksData?.content ?? [];

  const handleGenreChange = (
    event: React.ChangeEvent<HTMLInputElement> | null,
  ) => {
    if (event) {
      const genreId = Number(event.target.value);
      console.log(genreId);
      setSelectedGenreId(genreId);
    } else {
      setSelectedGenreId(null);
    }
  };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAvailabilityChange = (event: SelectChangeEvent) => {
    setAvailability(event.target.value as string);
    if (event.target.value === "ALL") {
      setAvailable(null);
    } else if (event.target.value === "AVAILABLE") {
      setAvailable(true);
    } else if (event.target.value === "CHECKED_OUT") {
      setAvailable(false);
    }
  };

  const handleSortChange = (event: SelectChangeEvent) => {
    const [field, direction] = (event.target.value as string).split("-");
    setSort(event.target.value);
    switch (field) {
      case "title":
        {
          if (direction === "asc")
            return items.sort((a, b) => a.title.localeCompare(b.title));
          if (direction === "desc")
            return items.sort((a, b) => b.title.localeCompare(a.title));
        }
        break;
      case "author":
        {
          if (direction === "asc")
            return items.sort((a, b) => a.author.localeCompare(b.author));
          if (direction === "desc")
            return items.sort((a, b) => b.author.localeCompare(a.author));
        }
        break;
      case "createdAt":
        items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <div className="bg-white border-b border-gray-200 text-center">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-4xl text-gray-900 mb-2">
            <h1 className="font-bold">
              Explora nuestra{" "}
              <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Colección
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Descubre miles de libros que abarcan todos los géneros
            </p>
          </div>
        </div>
      </div>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* filter */}
          <aside className="lg:w-72 space-y-6">
            <div className="space-y-6">
              <GenreFilter
                genres={genresData}
                onGenreSelect={handleGenreChange}
                selectedGenreId={selectedGenreId}
              />
              {/* Availability filter */}
              <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                  Disponibilidad
                </h3>
                <FormControl fullWidth>
                  <InputLabel id="select-label">Disponibilidad</InputLabel>
                  <Select
                    labelId="select-availability"
                    id=""
                    value={availability}
                    label="Disponibilidad"
                    onChange={(e) => handleAvailabilityChange(e)}
                  >
                    <MenuItem value={"ALL"}>Todos</MenuItem>
                    <MenuItem value={"AVAILABLE"}>Disponibles</MenuItem>
                    <MenuItem value={"CHECKED_OUT"}>Prestados</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
          </aside>
          {/* Main Content */}
          <section className="flex-1 space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search input */}
              <div className="flex-1">
                <TextField
                  fullWidth
                  placeholder="Busca por título, autor o categoría..."
                  onChange={(e) => debounced(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search className="text-gray-400" />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: "#4f46e5",
                      },
                      "& .Mui-focused fieldset": {
                        borderColor: "#4f46e5",
                      },
                    },
                  }}
                />
              </div>
              {/* sort dropdown */}
              <div className="md:w-64">
                <FormControl fullWidth>
                  <InputLabel>Ordenar por</InputLabel>
                  <Select
                    value={sort}
                    onChange={(e) => handleSortChange(e)}
                    label="Ordenar por"
                    startAdornment={
                      <InputAdornment position="start">
                        <Sort className="text-gray-400" />
                      </InputAdornment>
                    }
                    sx={{
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#e5e7eb",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#4f46e5",
                      },
                      "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#4f46e5",
                      },
                    }}
                  >
                    <MenuItem value={"title-asc"}>Título (A-Z)</MenuItem>
                    <MenuItem value={"title-desc"}>Título (Z-A)</MenuItem>
                    <MenuItem value={"author-asc"}>Autor (A-Z)</MenuItem>
                    <MenuItem value={"author-desc"}>Autor (Z-A)</MenuItem>
                    <MenuItem value={"createdAt-asc"}>Más recientes</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            {(booksData?.totalPages ?? 0) > 1 && (
              <div className="flex justify-center pt-4">
                <Pagination
                  count={booksData?.totalPages}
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
          </section>
        </div>
      </div>
    </div>
  );
};

export default Book;
