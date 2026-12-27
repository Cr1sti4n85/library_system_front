import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import type { Genre } from "../../../types/genre";
import { RadioButtonChecked, RadioButtonUnchecked } from "@mui/icons-material";
import { useState, type ChangeEvent } from "react";

type Props = {
  genres: Genre[];
  selectedGenreId: number | null;
  onGenreSelect: (event: ChangeEvent<HTMLInputElement> | null) => void;
};

const GenreFilter = ({ genres, selectedGenreId, onGenreSelect }: Props) => {
  const [checked, setChecked] = useState<boolean>(false);
  return (
    <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-900">Géneros</h3>
        {selectedGenreId && (
          <button
            onClick={() => onGenreSelect(null)}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors cursor-pointer"
          >
            Borrar
          </button>
        )}
      </div>

      <div
        className={`flex items-center space-x-2 py-2 px-3 mb-2 rounded-lg cursor-pointer transition-all duration-200
            ${
              !selectedGenreId
                ? "bg-indigo-50 text-indigo-700 ont-semibold"
                : "hover:bg-gray-50 text-gray-700"
            }`}
        onClick={() => {
          onGenreSelect(null);
        }}
      >
        {!selectedGenreId ? (
          <RadioButtonChecked sx={{ fontSize: 16, color: "#4f46e5" }} />
        ) : (
          <RadioButtonUnchecked sx={{ fontSize: 16 }} />
        )}
        <span className="text-sm">Todos los géneros</span>
      </div>
      <div className="space-y-1 pl-9 max-h-96 overflow-y-auto custom-scrollbar">
        <FormControl component="fieldset">
          <RadioGroup
            aria-labelledby={`genre-label`}
            id="rg-1"
            name="radio-buttons-group"
            onChange={(e) => {
              onGenreSelect(e);
              setChecked(true);
            }}
          >
            {genres.map((genre) => (
              <FormControlLabel
                checked={checked && selectedGenreId === genre.id}
                id={`fc-${genre.id}`}
                key={genre.id}
                value={genre.id}
                control={<Radio />}
                label={genre.name}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </div>
    </div>
  );
};

export default GenreFilter;
