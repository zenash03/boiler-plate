import Image from 'next/image';
import React from 'react';

function ProductSection({products}) {
  return (
    <section className="py-12 px-8 min-h-svh flex flex-col justify-center bg-pink-300">
      <h2 className="text-2xl font-semibold mb-6 text-center dark:text-white">Produk Kami</h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto">
        {products.map((product, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center">
            <Image src={`/images/${product.imageUrl}`} alt={product.name} width={200} height={200} className="mb-4 object-cover rounded-lg max-h-60" />
            <div className="font-bold text-lg mb-2 dark:text-white">{product.name}</div>
            <div className="text-gray-600 dark:text-gray-300 text-center">{product.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default ProductSection;
