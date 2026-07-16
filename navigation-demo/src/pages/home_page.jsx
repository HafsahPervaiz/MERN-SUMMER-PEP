import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <section className="heroSection">
        <h1>Welcome to My Book Store</h1>

        <p>
          Discover amazing books and explore new stories.
        </p>

        <Link to="/products">
          <button className="exploreBtn">
            Explore Books
          </button>
        </Link>
      </section>
    </>
  );
}

export default HomePage;