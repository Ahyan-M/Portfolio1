export type ReadingBook = {
  id: string;
  title: string;
  author: string;
  note: string;
  cover: string;
  ink: string;
};

const placeholderNote = "Add a quick thought or takeaway from this book.";

export const readingBooks: ReadingBook[] = [
  {
    id: "reading-book-1",
    title: "Book title",
    author: "Author name",
    note: placeholderNote,
    cover: "#e8dfd1",
    ink: "#3d352c",
  },
  {
    id: "reading-book-2",
    title: "Book title",
    author: "Author name",
    note: placeholderNote,
    cover: "#d9e3da",
    ink: "#293a31",
  },
  {
    id: "reading-book-3",
    title: "Book title",
    author: "Author name",
    note: placeholderNote,
    cover: "#ead4c4",
    ink: "#5d4035",
  },
  {
    id: "reading-book-4",
    title: "Book title",
    author: "Author name",
    note: placeholderNote,
    cover: "#d9dce0",
    ink: "#343d4a",
  },
];
