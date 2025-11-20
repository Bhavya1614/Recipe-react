function Idli() {
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-green-700">Idli Recipe</h1>

            <img
                src="../idli.jpg"  // replace if you want another image
                alt="Idli"
                className="w-full rounded-lg shadow-lg mb-6"
            />

            <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
            <ul className="list-disc list-inside mb-6 space-y-1">
                <li>2 cups idli rice</li>
                <li>1 cup urad dal (black gram)</li>
                <li>1 cup water (for grinding)</li>
                <li>Salt (as needed)</li>
                <li>Oil (for greasing molds)</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
                <li>Wash idli rice and urad dal separately and soak for 4–5 hours.</li>
                <li>Grind urad dal into a smooth fluffy batter.</li>
                <li>Grind rice into a slightly coarse batter.</li>
                <li>Mix both batters, add salt, and keep overnight for fermentation.</li>
                <li>Grease the idli plates with oil.</li>
                <li>Pour the fermented batter into idli molds.</li>
                <li>Steam cook for 10–12 minutes.</li>
                <li>Serve hot idlis with chutney and sambar.</li>
            </ol>
        </div>
    );
}

export default Idli;

