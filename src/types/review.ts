export type Review = {
  id: string;
  movieId: number;
  userId: string;
  userName: string;
  userAvatarUrl: string | null;
  title: string;
  content: string;
  rating: number;
  containsSpoiler: boolean;
  createdAt: string;
};

export type ReviewInsert = {
  movie_id: number;
  user_id: string;
  title: string;
  content: string;
  rating: number;
  contains_spoiler: boolean;
};
