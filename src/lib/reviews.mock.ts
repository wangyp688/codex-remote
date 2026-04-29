import type { Review } from "@/types/review";

export const mockReviews: Review[] = [
  {
    id: "rvw-1",
    movieId: 2046,
    userId: "user-1",
    userName: "LunaFrame",
    userAvatarUrl: null,
    title: "Every glance feels like dialogue",
    content:
      "This is the kind of film that makes a review site feel worth building. It rewards slower writing, visual references, and more emotional reactions.",
    rating: 9,
    containsSpoiler: false,
    createdAt: "2026-04-24T09:30:00.000Z",
  },
  {
    id: "rvw-2",
    movieId: 27205,
    userId: "user-2",
    userName: "PixelHarbor",
    userAvatarUrl: null,
    title: "Still one of the best blockbusters to discuss",
    content:
      "Great choice for testing long threads because people naturally debate the ending, the dream logic, and the emotional arc all at once.",
    rating: 8,
    containsSpoiler: true,
    createdAt: "2026-04-23T14:20:00.000Z",
  },
  {
    id: "rvw-3",
    movieId: 496243,
    userId: "user-3",
    userName: "PaperCinema",
    userAvatarUrl: null,
    title: "Sharp, funny, and quietly devastating",
    content:
      "This is perfect for a spoiler-toggle demo because so much of the pleasure comes from watching the structure unfold in stages.",
    rating: 9,
    containsSpoiler: true,
    createdAt: "2026-04-22T18:45:00.000Z",
  },
  {
    id: "rvw-4",
    movieId: 157336,
    userId: "user-4",
    userName: "NorthStar",
    userAvatarUrl: null,
    title: "A very good movie for long-form reviews",
    content:
      "There is room here for science notes, family themes, and pure spectacle reactions, which makes the page feel alive once comments are added.",
    rating: 9,
    containsSpoiler: false,
    createdAt: "2026-04-21T07:10:00.000Z",
  },
];
