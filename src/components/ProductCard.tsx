import type { Product } from "../types/product";
export default function ProductCard({ product }: { product: Product }) {
  return (
    <>
      <div className=" max-w-xs rounded-lg border border-gray-200 bg-white overflow-hidden">
        <div className="bg-gray-200 relative">
          {product.stock < 10 && (
            <span className="absolute top-2 left-2 rounded-full text-red-600 bg bg-yellow-200 p-1 border border-amber-500">
              Low Stock
            </span>
          )}
          <img className="w-full" src={product.thumbnail} alt={product.title} />
        </div>
        <div className="p-4">
          {product.brand && (
            <p className="text-xs uppercase text-gray-500">{product.brand}</p>
          )}
          <h2 className="font-semibold">{product.title}</h2>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-green-800">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-600">
              ★{product.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
