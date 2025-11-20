import { Link } from "react-router-dom";

export default function RecipesPage() {
    const items = [
        {
            title: "Biryani",
            image:
                "./biryani.jpg",
            path: "biryani",
        },
        {
            title: "Pizza",
            image:
                "../pizza.jpg",
            path: "pizza",
        },
        {
            title: "Idli",
            image:
                "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
            path: "idli",
        },
        {
            title: "Burger",
            image:
                "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
            path: "burger",
        },
        {
            title: "Noodles",
            image:
                "./noodles.jpg",
            path: "noodles",
        },
    ];

    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {items.map((item, index) => (
                <Link
                    key={index}
                    to={`/recipes/${item.path}`}
                    className="block rounded-xl shadow-lg hover:shadow-2xl transition p-3 bg-white"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover rounded-lg"
                    />
                    <h2 className="text-xl font-semibold mt-3 text-center">{item.title}</h2>
                </Link>
            ))}
        </div>
    );
}
