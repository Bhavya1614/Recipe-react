function Biryani() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-yellow-700">Biryani Recipe</h1>

      <img
        src="../biryani.jpg"   // you can replace this with your own image URL
        alt="Biryani"
        className="w-full rounded-lg shadow-lg mb-6"
      />

      <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc list-inside mb-6 space-y-1">
        <li>2 cups Basmati rice</li>
        <li>500g chicken</li>
        <li>2 onions (fried)</li>
        <li>2 tomatoes</li>
        <li>1 cup curd</li>
        <li>Biryani masala</li>
        <li>Mint & coriander leaves</li>
        <li>Ginger garlic paste</li>
        <li>Oil / Ghee</li>
        <li>Salt, turmeric, red chilli powder</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>Wash and soak rice for 30 minutes.</li>
        <li>Marinate chicken with curd, spices, and ginger garlic paste.</li>
        <li>Cook the chicken until soft.</li>
        <li>Cook the rice separately until 70% done.</li>
        <li>Layer rice and chicken together and add fried onions, mint, and coriander.</li>
        <li>Close the lid and cook on low flame for 15–20 minutes (Dum cooking).</li>
        <li>Serve hot with raita.</li>
      </ol>
    </div>
  );
}

export default Biryani;
