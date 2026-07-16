import books from "../data/books.json";
import BookCard from "./bookcard";

function BookList({ addToCart }) {
  return (
    <div className="booksList">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default BookList;