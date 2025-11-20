import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg flex items-center justify-between">

            {/* Logo */}
            <h1 className="text-2xl font-bold tracking-wide">
                RecipesApp
            </h1>

            {/* Menu Links */}
            <div className="space-x-6 text-lg font-medium">
                <Link
                    to="/"
                    className="hover:text-yellow-400 transition-colors duration-200"
                >
                    Home
                </Link>

                <Link
                    to="/about"
                    className="hover:text-yellow-400 transition-colors duration-200"
                >
                    ABOUT
                </Link>

                <Link
                    to="/contact"
                    className="hover:text-yellow-400 transition-colors duration-200"
                >
                    CONTACT
                </Link>

                <Link
                    to="/recipes"
                    className="hover:text-yellow-400 transition-colors duration-200"
                >
                    Recipes
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;
