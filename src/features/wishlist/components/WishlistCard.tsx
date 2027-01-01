import { Delete, Person } from "@mui/icons-material";
import { Button } from "@mui/material";
import type { BookDTO } from "../../../types/book";

interface WishlistCardProps {
  book: BookDTO;
  onViewDetails: (book: BookDTO) => void;
  onRemove: (book: BookDTO) => void;
  removing?: boolean;
}

const WishlistCard = ({
  book,
  onViewDetails,
  onRemove,
  removing = false,
}: WishlistCardProps) => {
  return (
    <article
      className={`group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1 ${
        removing ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <div className="relative h-64 bg-linear-to-br from-indigo-100 to-purple-100 overflow-hidden">
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {book.title}
        </h3>
        <div className="flex items-center space-x-2 text-gray-600 mb-3">
          <Person sx={{ fontSize: 16 }} />
          <span className="text-sm line-clamp-1">{book.author}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span>ISBN: {book.isbn}</span>
          <span>
            {book.availableCopies}/{book.totalCopies} copias
          </span>
        </div>
        {book.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {book.description}
          </p>
        )}
        <div className="flex gap-2">
          <Button
            variant="outlined"
            fullWidth
            onClick={() => onViewDetails(book)}
            sx={{
              textTransform: "none",
              borderColor: "#4f46e5",
              color: "#4f46e5",
              fontWeight: 600,
              "&:hover": {
                borderColor: "#4338ca",
                bgcolor: "#eef2ff",
              },
            }}
          >
            VER
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => onRemove(book)}
            disabled={removing}
            aria-label="Eliminar de la wishlist"
            startIcon={<Delete />}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Quitar
          </Button>
        </div>
      </div>
    </article>
  );
};

export default WishlistCard;
