import BookList from "../components/booklist";

function Products({ addToCart }) {
  return (
    <section className="popularBooks">
      <h2>Popular Books</h2>

      <BookList addToCart={addToCart} />

    </section>
  );
}

export default Products;