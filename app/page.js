import Image from "next/image";
export default function Home() {

  const products = [
    {
      name: "iPhone 15 Pro Max",
      price: "$1,299",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Samsung S24 Ultra",
      price: "$1,199",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Xiaomi 14",
      price: "$899",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <main className="bg-gradient-to-b from-black via-zinc-900 to-black text-white min-h-screen">  

      <nav className="flex items-center justify-between px-6 py-5 border-b border-gray-800">

        <h1 className="text-2xl md:text-3xl font-bold">
          SmartCell
        </h1>

        <div className="hidden md:flex gap-6 text-sm">
          <a href="#">Inicio</a>
          <a href="#">Productos</a>
          <a href="#">Ofertas</a>
          <a href="#">Contacto</a>
        </div>

        <button className="bg-white text-black px-4 py-2 rounded-full font-semibold">
          WhatsApp
        </button>

      </nav>

      <section className="relative flex flex-col items-center justify-center text-center py-40 px-6 overflow-hidden">

  <div className="absolute w-96 h-96 bg-white/10 blur-3xl rounded-full top-10"></div>

  <p className="uppercase tracking-[0.3em] text-gray-400 text-sm">
    SmartCell Premium
  </p>

  <h2 className="text-6xl md:text-8xl font-black max-w-5xl leading-tight mt-6">
    Tecnología premium para personas premium
  </h2>

  <p className="text-gray-400 mt-8 text-xl max-w-2xl">
    Descubre los smartphones más potentes del mercado con estilo, velocidad y elegancia.
  </p>

  <div className="flex gap-4 mt-10">

    <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition">
      Comprar Ahora
    </button>

    <button className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition">
      Ver Catálogo
    </button>

  </div>

</section>

      <section className="px-6 pb-20">

        <h3 className="text-4xl font-bold mb-10">
          Productos Destacados
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product, index) => (

            <div
              key={index}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-white hover:scale-105 transition duration-300"
            >

              <Image
  src={product.image}
  alt={product.name}
  width={500}
  height={500}
  className="w-full h-80 object-cover"
/>

              <div className="p-6">

                <h4 className="text-2xl font-bold">
                  {product.name}
                </h4>

                <p className="text-gray-400 mt-2">
                  {product.price}
                </p>

                <button className="mt-6 bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
  Comprar
</button>

              </div>

            </div>

          ))}

        </div>

      </section>
<footer className="border-t border-zinc-800 mt-20 px-6 py-10">

  <div className="flex flex-col md:flex-row items-center justify-between gap-6">

    <div>
      <h2 className="text-2xl font-bold">
        SmartCell
      </h2>

      <p className="text-gray-500 mt-2">
        Tecnología premium para todos.
      </p>
    </div>

    <div className="flex gap-6 text-gray-400 text-sm">

      <a href="#" className="hover:text-white transition">
        Instagram
      </a>

      <a href="#" className="hover:text-white transition">
        WhatsApp
      </a>

      <a href="#" className="hover:text-white transition">
        TikTok
      </a>

    </div>

  </div>

</footer>
    </main>
  );
}