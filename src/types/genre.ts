export type GenreDto = {
  id?: number;
  code: string;
  name: string;
  description?: string;
  displayOrder?: number;
  active?: boolean;
  parentGenreId?: number;
  parentGenreName?: string;
  subGenres?: GenreDto[];
  bookCount?: number;
  createdAt?: string;
  updatedAt?: string;
};
