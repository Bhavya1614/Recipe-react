function Burger() {
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-red-700">Burger Recipe</h1>

            <img
                src="../burger.jpg"   // you can change this image
                alt="Burger"
                className="w-full rounded-lg shadow-lg mb-6"
            />

            <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-disc list-inside mb-6 space-y-1">
                <li>Burger buns</li>
                <li>1 cup minced chicken / paneer patty</li>
                <li>1 onion (sliced)</li>
                <li>1 tomato (sliced)</li>
                <li>1 lettuce leaf</li>
                <li>Cheese slice</li>
                <li>Salt & pepper</li>
                <li>Mayonnaise</li>
                <li>Tomato ketchup</li>
                <li>Oil / butter</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
                <li>Season the patty with salt and pepper and cook it in oil/butter.</li>
                <li>Lightly toast the burger buns.</li>
                <li>Spread mayonnaise on the bottom bun.</li>
                <li>Add lettuce, tomato slices, onion slices, and the cooked patty.</li>
                <li>Place a cheese slice on top of the patty.</li>
                <li>Add ketchup and cover with the top bun.</li>
                <li>Serve hot with fries.</li>
            </ol>
        </div>
    );
}

export default Burger;

