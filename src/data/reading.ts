export type ReadingBook = {
  id: string;
  title: string;
  author: string;
  note: string;
  image: string;
  alt: string;
};

export const readingBooks: ReadingBook[] = [
  {
    id: "how-to-win-the-premier-league",
    title: "How to Win the Premier League",
    author: "Ian Graham",
    note: "This book combined my two biggest interests, football and data. It was fascinating to see how analytics helped shape the Liverpool team I love, from finding undervalued players to building the squad that went on to win the Champions League and the Premier League. The genius was in using data to spot what the eye can miss, and that's the kind of work I want to do.",
    image: "/book-covers/how-to-win-premier-league.jpg",
    alt: "Cover of How to Win the Premier League by Ian Graham",
  },
  {
    id: "the-spectre-of-pep",
    title: "The Spectre of Pep",
    author: "Jon Mackenzie",
    note: "It was interesting to read about the greatest tactician and manager in the world, and how Guardiola's ideas on positioning and pressing spread through modern football. It made me watch matches differently, focusing on shape and movement instead of just the ball.",
    image: "/book-covers/spectre-of-pep.jpg",
    alt: "Cover of The Spectre of Pep by Jon Mackenzie",
  },
  {
    id: "all-the-light-we-cannot-see",
    title: "All the Light We Cannot See",
    author: "Anthony Doerr",
    note: "Beautifully written, with short chapters that made it hard to put down. A different kind of read for me, and a good reminder of how stories can change your perspective.",
    image: "/book-covers/all-the-light-we-cannot-see.jpg",
    alt: "Cover of All the Light We Cannot See by Anthony Doerr",
  },
  {
    id: "shutter-island",
    title: "Shutter Island",
    author: "Dennis Lehane",
    note: "A tense, twisty read that kept me guessing until the end. Fast-paced and a good change of pace from my usual non-fiction.",
    image: "/book-covers/shutter-island.jpg",
    alt: "Cover of Shutter Island by Dennis Lehane",
  },
];
