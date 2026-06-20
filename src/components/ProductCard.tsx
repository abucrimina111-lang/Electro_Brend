import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Eye, Star, CheckCircle, Flame } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data';
import { ProductImageRenderer } from './ProductImageRenderer';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl border border-slate-200/80 hover:border-electro-blue-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group select-none"
      id={`product-card-${product.id}`}
    >
      
      {/* Popular labels */}
      {product.isPopular && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-electro-orange-500 to-electro-orange-600 text-white text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
          <Flame className="w-3 h-3 text-white fill-white" />
          XIT SAVDO
        </div>
      )}

      {/* Product Image Holder */}
      <div className="bg-white p-6 h-56 flex items-center justify-center relative overflow-hidden transition-colors">
        {/* Decorative Grid Backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(14,165,233,0.015)_1px,_transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        <div className="transform group-hover:scale-105 transition-transform duration-300 w-full h-full flex items-center justify-center">
          <ProductImageRenderer type={product.image} />
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand/Specs Header badge */}
          <div className="flex items-center justify-between mb-1.5 font-mono text-[10px] text-zinc-500">
            <span className="uppercase tracking-wider font-semibold text-electro-blue-600 bg-electro-blue-50 px-2 py-0.5 rounded">
              MUTAI® JУXОЗ
            </span>
            <span>{product.amps || product.volts}</span>
          </div>

          <h3 className="text-md font-display font-extrabold text-slate-800 leading-snug hover:text-electro-blue-600 transition-colors cursor-pointer" onClick={() => onViewDetails(product)}>
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 mt-2 leading-relaxed">
            {product.description}
          </p>

          {/* Quick specs pill row */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.poles && (
              <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                ⚙️ {product.poles}
              </span>
            )}
            <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              📦 Zaxira: {product.stock} dona
            </span>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          
          {/* Rating and price row */}
          <div className="flex items-center justify-between gap-1 mb-3">
            <div>
              <span className="text-[10px] font-mono text-slate-400 block tracking-wide uppercase">HAQIQIY RAQAMLI NARXI</span>
              <span className="text-lg font-mono font-black text-electro-blue-900">
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="flex items-center gap-1 px-1.5 py-0.5 bg-yellow-50 rounded border border-yellow-200">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-mono font-black text-yellow-800">{product.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-5 gap-2">
            <button
              onClick={() => onViewDetails(product)}
              className="col-span-1.5 flex items-center justify-center p-2.5 rounded-xl border border-slate-200 hover:border-electro-blue-400 hover:bg-electro-blue-50/50 text-slate-500 hover:text-electro-blue-600 transition-colors cursor-pointer focus:outline-none"
              title="Batafsil ma'lumot"
              id={`btn-view-${product.id}`}
            >
              <Eye className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => onAddToCart(product)}
              className="col-span-3.5 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-sans font-bold text-xs text-white bg-gradient-to-r from-electro-blue-600 to-electro-blue-800 hover:from-electro-blue-500 hover:to-electro-blue-700 shadow-sm hover:shadow shadow-electro-blue-100 transition-all cursor-pointer focus:outline-none"
              id={`btn-add-cart-${product.id}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>SAVATGA QO'SHISH</span>
            </button>
          </div>
        </div>

      </div>

    </motion.div>
  );
};
