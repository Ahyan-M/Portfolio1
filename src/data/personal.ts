export type PhotoDumpPhoto = {
  id: string;
  image: string;
  alt: string;
  caption: string;
};

export const photoDumpPhotos: PhotoDumpPhoto[] = [
  {
    id: "chess",
    image: "/photos/chess.jpeg",
    alt: "A chessboard set up for a game",
    caption: "A game of chess",
  },
  {
    id: "raptors",
    image: "/photos/raptors.jpeg",
    alt: "The Toronto Raptors court during a game",
    caption: "Raptors night",
  },
  {
    id: "cn-tower",
    image: "/photos/cn-tower.jpeg",
    alt: "The CN Tower at dusk in downtown Toronto",
    caption: "Toronto at dusk",
  },
  {
    id: "golf",
    image: "/photos/golf.jpeg",
    alt: "A quiet day out on a golf course",
    caption: "Out on the course",
  },
  {
    id: "reading",
    image: "/photos/reading.jpeg",
    alt: "A book open beside a laptop",
    caption: "A slower moment",
  },
];

export const spotifyPlaylistId = "2HJoWmMMY9qMUjcjAK0tcQ";
export const spotifyPlaylistUrl = `https://open.spotify.com/playlist/${spotifyPlaylistId}`;
export const spotifyPlaylistEmbedUrl = `https://open.spotify.com/embed/playlist/${spotifyPlaylistId}?utm_source=generator&theme=0`;
