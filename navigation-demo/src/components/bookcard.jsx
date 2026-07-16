function BookCard({ book, addToCart }) {
  return (
    <div className="book">

      <img
        src={`/books/${book.image}`}
        alt={book.name}
      />

      <h3>{book.name}</h3>

      <p>{book.author}</p>

      <strong>₹{book.price}</strong>

      <button onClick={() => addToCart(book)}>
        Add To Cart
      </button>

    </div>
  );
}

export default BookCard;