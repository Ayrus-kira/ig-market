import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(
      "http://100.53.238.149:5000/api/products"
    );

    setProducts(res.data);
  };

  return (
    <div className="bg-black text-white min-h-screen">

      {/* Hero */}
      <div
        className="h-[60vh] bg-cover bg-center flex flex-col items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070')",
        }}
      >
        <div className="bg-black/60 p-10 rounded-2xl text-center">
          <h1 className="text-6xl font-bold text-red-500">
            DiwaliHub 🎆
          </h1>

          <p className="mt-4 text-xl">
            Celebrate Diwali with amazing offers
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="p-10">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Trending Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white text-black rounded-2xl overflow-hidden shadow-xl"
            >

              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-2xl font-bold">
                  {product.name}
                </h3>

                <p className="mt-2 text-gray-600">
                  {product.description}
                </p>

                <p className="text-red-500 text-2xl mt-4">
                  ₹{product.price}
                </p>

                <button className="mt-5 bg-red-500 text-white px-5 py-3 rounded-xl w-full">
                  Add To Cart
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default App;
