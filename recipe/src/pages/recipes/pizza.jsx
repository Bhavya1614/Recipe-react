function Pizza() {
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-red-700">Pizza Recipe</h1>

            <img
                src="../pizza.jpg"   // replace this with any pizza image you like
                alt="Pizza"
                className="w-full rounded-lg shadow-lg mb-6"
            />

            <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-disc list-inside mb-6 space-y-1">
                <li>2 cups all-purpose flour</li>
                <li>1 tsp yeast</li>
                <li>1 tsp sugar</li>
                <li>1/2 tsp salt</li>
                <li>2 tbsp olive oil</li>
                <li>1/2 cup warm water</li>
                <li>Pizza sauce</li>
                <li>Mozzarella cheese</li>
                <li>Vegetables (capsicum, onion, sweet corn, mushroom)</li>
                <li>Chilli flakes & oregano</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
                <li>Mix warm water, sugar, and yeast. Let it activate for 10 minutes.</li>
                <li>Combine flour, salt, and olive oil, then add yeast mixture to form dough.</li>
                <li>Knead the dough for 5–6 minutes and rest it for 1 hour.</li>
                <li>Roll the dough into a pizza base and poke small holes using a fork.</li>
                <li>Apply pizza sauce evenly.</li>
                <li>Add cheese and your favourite toppings.</li>
                <li>Sprinkle chilli flakes and oregano.</li>
                <li>Bake at 200°C for 12–15 minutes or until the crust is golden.</li>
                <li>Slice and serve hot.</li>
            </ol>
        </div>
    );
}

export default Pizza;
