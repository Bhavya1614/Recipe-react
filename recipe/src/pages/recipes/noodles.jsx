function Noodles() {
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-orange-700">Noodles Recipe</h1>

            <img
                src="../noodles.jpg "  // replace if you want another image
                alt="Noodles"
                className="w-full rounded-lg shadow-lg mb-6"
            />

            <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-disc list-inside mb-6 space-y-1">
                <li>1 packet noodles</li>
                <li>1 onion (sliced)</li>
                <li>1 carrot (thinly sliced)</li>
                <li>1 capsicum (thinly sliced)</li>
                <li>2 green chillies</li>
                <li>2 tbsp soy sauce</li>
                <li>1 tbsp red chilli sauce</li>
                <li>1 tbsp vinegar</li>
                <li>Salt & pepper</li>
                <li>Oil</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
                <li>Boil noodles and drain them; add a little oil to prevent sticking.</li>
                <li>Heat oil in a pan and sauté onions and green chillies.</li>
                <li>Add carrots and capsicum; cook for 2–3 minutes.</li>
                <li>Add soy sauce, chilli sauce, vinegar, salt, and pepper.</li>
                <li>Add the boiled noodles and mix gently.</li>
                <li>Stir fry for 2–3 minutes until everything blends well.</li>
                <li>Serve hot.</li>
            </ol>
        </div>
    );
}

export default Noodles;

