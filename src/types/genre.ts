export type Genre = {
  id?: number;
  code: string;
  name: string;
  description?: string;
  displayOrder?: number;
  active?: boolean;
  parentGenreId?: number;
  parentGenreName?: string;
  subGenres?: Genre[];
  bookCount?: number;
  createdAt?: string;
  updatedAt?: string;
};
