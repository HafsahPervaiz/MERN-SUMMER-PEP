import { Link } from "react-router-dom";

function Header(){

    return(
        <header className="header">

            <div>
                MY BOOK STORE 📚
            </div>

            <nav>
                <ul className="navbar">

                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/products">Products</Link>
                    </li>

                    <li>
                        <Link to="/about">About</Link>
                    </li>

                </ul>
            </nav>

        </header>
    )

}

export default Header;