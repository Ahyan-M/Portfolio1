export type PhotoDumpPhoto = {
  id: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  color: string;
  rotation: number;
  left: number;
  top: number;
};

export type PhotoDumpSet = {
  photos: PhotoDumpPhoto[];
};

// Add images under public/photos and set each image, alt, width, and height from the original photo.
export const photoDumpSets: PhotoDumpSet[] = [
  {
    photos: [
      { id: "photo-01", image: "", alt: "", width: 640, height: 800, color: "#cfd9c3", rotation: -8, left: 1, top: 16 },
      { id: "photo-02", image: "", alt: "", width: 800, height: 640, color: "#ead3b6", rotation: 6, left: 22, top: 3 },
      { id: "photo-03", image: "", alt: "", width: 720, height: 960, color: "#bfcbb2", rotation: -3, left: 44, top: 25 },
    ],
  },
  {
    photos: [
      { id: "photo-04", image: "", alt: "", width: 640, height: 800, color: "#e8cbb9", rotation: -7, left: 1, top: 16 },
      { id: "photo-05", image: "", alt: "", width: 760, height: 600, color: "#d7b6a6", rotation: 7, left: 22, top: 3 },
      { id: "photo-06", image: "", alt: "", width: 720, height: 960, color: "#f0e2d2", rotation: -2, left: 44, top: 25 },
    ],
  },
  {
    photos: [
      { id: "photo-07", image: "", alt: "", width: 640, height: 800, color: "#d7cde6", rotation: -8, left: 1, top: 16 },
      { id: "photo-08", image: "", alt: "", width: 800, height: 640, color: "#cecbc1", rotation: 5, left: 22, top: 3 },
      { id: "photo-09", image: "", alt: "", width: 720, height: 960, color: "#bfd8d5", rotation: -3, left: 44, top: 25 },
    ],
  },
];

export const spotifyPlaylistId = "2HJoWmMMY9qMUjcjAK0tcQ";
export const spotifyPlaylistUrl = `https://open.spotify.com/playlist/${spotifyPlaylistId}`;
export const spotifyPlaylistEmbedUrl = `https://open.spotify.com/embed/playlist/${spotifyPlaylistId}?utm_source=generator&theme=0`;
