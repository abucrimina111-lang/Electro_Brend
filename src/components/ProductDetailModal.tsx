import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingCart, ShieldCheck, Heart, Trash2, Milestone, ChevronRight, Check } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../data';
import { ProductImageRenderer } from './ProductImageRenderer';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCartWithQty: (p: Product, qty: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onAddToCartWithQty }) => {
  const [qty, setQty] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCartWithQty(product, qty);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm selection:bg-electro-blue-700 font-sans" id="product-detail-modal">
      
      {/* Background click listener */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card body */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row border border-slate-100 max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button top-right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          id="btn-close-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Dynamic Visual Box */}
        <div className="md:w-5/12 bg-white p-8 flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-slate-100">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.012)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(14,165,233,0.012)_1px,_transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          
          <div className="bg-electro-blue-50 text-[10px] font-mono text-electro-blue-700 px-3 py-1 rounded-full w-max flex items-center gap-1.5 font-bold uppercase tracking-wide">
            <span className="w-2 h-2 rounded-full bg-electro-blue-500 animate-ping" />
            MUTAI ORIGINAL
          </div>

          <div className="my-10 w-full h-48 flex items-center justify-center">
            <ProductImageRenderer type={product.image} />
          </div>

          <div className="p-3 bg-electro-blue-50/60 border border-electro-blue-100 rounded-xl text-center">
            <p className="text-[10px] text-slate-500 leading-normal font-mono">
              Sertifikatlangan model (IEC Standart). Kafolat 12 oy. 
            </p>
          </div>
        </div>

        {/* Right Side: Information Panel */}
        <div className="md:w-7/12 p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase font-mono text-electro-blue-600 tracking-widest font-semibold">
              KATEGORIYA: {product.category.toUpperCase()}
            </span>

            <h2 className="text-2xl font-display font-extrabold text-slate-900 mt-1 mb-3">
              {product.name}
            </h2>

            {/* Price display with UZS */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-mono font-black text-electro-blue-900">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(Math.round(product.price * 1.15))}
              </span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Spec parameters grid */}
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">TEXNIK KO'RSATKICHLARI:</h4>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {product.amps && (
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono">Tok kuchi:</span>
                  <strong className="text-slate-800 font-mono">{product.amps}</strong>
                </div>
              )}
              {product.volts && (
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono">Kuchlanish:</span>
                  <strong className="text-slate-800 font-mono">{product.volts}</strong>
                </div>
              )}
              {product.poles && (
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center text-xs col-span-2">
                  <span className="text-slate-400 font-mono">Fazalilik kuchi & Kutbi:</span>
                  <strong className="text-slate-800 font-mono">{product.poles}</strong>
                </div>
              )}
            </div>

            {/* Bullet features */}
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">ASOSIY AVZALLIKLARI:</h4>
            <ul className="space-y-1.5 mb-6">
              {product.features.map((feat, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-100 pt-5">
            {/* Quantity select row */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs text-slate-500 font-mono">
                Omborda mavjud: <strong className="text-slate-800 font-bold">{product.stock} dona</strong>
              </span>

              {/* Counter units */}
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setQty(prev => Math.max(1, prev - 1))}
                  className="px-3.5 py-1.5 text-sm bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                  disabled={qty <= 1}
                >
                  -
                </button>
                <span className="px-4 py-1.5 font-mono text-sm font-bold text-slate-800 select-none">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(prev => Math.min(product.stock, prev + 1))}
                  className="px-3.5 py-1.5 text-sm bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                  disabled={qty >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            {/* Direct action button */}
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`w-full py-3.5 rounded-xl font-sans font-bold text-sm text-center flex items-center justify-center gap-2 transition-all cursor-pointer ${
                added 
                  ? 'bg-emerald-500 text-white shadow-md' 
                  : 'bg-gradient-to-r from-electro-blue-600 to-electro-blue-800 hover:from-electro-blue-500 hover:to-electro-blue-700 text-white shadow-lg shadow-electro-blue-100'
              }`}
              id="btn-add-modal-submit"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>SAVATGA MUVAFFAQIYATLI QO'SHILDI!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 text-white" />
                  <span>{formatPrice(product.price * qty)} — SAVATGA QO'SHISH</span>
                </>
              )}
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
