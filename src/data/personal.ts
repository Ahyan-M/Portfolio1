export type PhotoDumpPhoto = {
  id: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  color: string;
  rotation: number;
};

// Add images under public/photos and set each image, alt, width, and height from the original photo.
export const photoDumpPhotos: PhotoDumpPhoto[] = [
  {
    id: "photo-01",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#cfd9c3",
    rotation: -3.6,
  },
  {
    id: "photo-02",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#ead3b6",
    rotation: 2.8,
  },
  {
    id: "photo-03",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#bfcbb2",
    rotation: -1.6,
  },
  {
    id: "photo-04",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#e8cbb9",
    rotation: 3.4,
  },
  {
    id: "photo-05",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#d7b6a6",
    rotation: -2.7,
  },
  {
    id: "photo-06",
    image: "",
    alt: "",
    width: 640,
    height: 800,
    color: "#bfd8d5",
    rotation: 1.3,
  },
];

export const spotifyPlaylistId = "2HJoWmMMY9qMUjcjAK0tcQ";
export const spotifyPlaylistUrl = `https://open.spotify.com/playlist/${spotifyPlaylistId}`;
export const spotifyPlaylistEmbedUrl = `https://open.spotify.com/embed/playlist/${spotifyPlaylistId}?utm_source=generator&theme=0`;
