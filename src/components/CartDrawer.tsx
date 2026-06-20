import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, ShieldCheck, CreditCard, ChevronRight, CheckCircle, Truck, PhoneCall, Smile } from 'lucide-react';
import { CartItem, Product, Order } from '../types';
import { formatPrice } from '../data';
import { ProductImageRenderer } from './ProductImageRenderer';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (pId: string, delta: number) => void;
  onRemoveItem: (pId: string) => void;
  onClearCart: () => void;
  onOrderComplete: (order: Order) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderComplete
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'payme' | 'click' | 'cash'>('click');
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);

  // Status tracking simulated phases for success step
  const [processingPhase, setProcessingPhase] = useState<number>(0);

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || (deliveryType === 'delivery' && !address)) {
      alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
      return;
    }

    const newOrder: Order = {
      id: "EB-" + Math.floor(100000 + Math.random() * 900000),
      customerName: name,
      phone: phone,
      address: deliveryType === 'delivery' ? address : "Dokondan olib ketish",
      deliveryType,
      paymentMethod,
      items: [...cartItems],
      totalPrice,
      date: new Date().toLocaleString("uz-UZ", { hour12: false }),
      status: 'pending'
    };

    setReceiptOrder(newOrder);
    setStep('success');
    
    // Simulate dispatcher progression phases:
    const interval = setInterval(() => {
      setProcessingPhase(prev => {
        if (prev >= 2) {
          clearInterval(interval);
          return 2;
        }
        return prev + 1;
      });
    }, 2800);

    onOrderComplete(newOrder);
  };

  const resetDrawer = () => {
    setStep('cart');
    setName('');
    setPhone('');
    setAddress('');
    setReceiptOrder(null);
    setProcessingPhase(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm selection:bg-electro-blue-700 font-sans" id="cart-drawer-backdrop">
      {/* Click outside to close (only if not in success step to secure checkout) */}
      <div className="absolute inset-0" onClick={() => step !== 'success' && onClose()} />

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between z-10 overflow-hidden border-l border-slate-100"
        id="cart-drawer-container"
      >
        {/* HEADER */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="bg-electro-blue-600 p-2 rounded-xl text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-slate-800 text-lg">
                Savat
              </h3>
              <span className="text-[10px] font-mono font-bold text-electro-blue-600 uppercase tracking-widest leading-none">
                {cartItems.length} XIL SAVDO JIHOZLARI
              </span>
            </div>
          </div>

          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
              id="btn-close-cart"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* STEP 1: CART LIST VIEW */}
        {step === 'cart' && (
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4 animate-bounce">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h4 className="font-display font-bold text-slate-700 text-lg">Sizning savatingiz hozircha bo'sh</h4>
                <p className="text-xs text-slate-500 max-w-xs mt-2 leading-relaxed">
                  Elektrotexnika va avtomatika datchiklarini do'konimizdan topib savatga qo'shishingiz mumkin.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-electro-blue-600 text-white font-semibold text-xs tracking-wider uppercase hover:bg-electro-blue-700 transition cursor-pointer"
                  id="btn-back-to-shop"
                >
                  Xaridlarni boshlash
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layoutId={`cart-item-${item.product.id}`}
                    className="flex gap-4 p-3.5 bg-slate-50 border border-slate-100 rounded-2xl relative"
                  >
                    {/* Compact Image */}
                    <div className="w-16 h-16 shrink-0 bg-white border border-slate-100 rounded-xl p-1.5 flex items-center justify-center">
                      <ProductImageRenderer type={item.product.image} />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 leading-snug line-clamp-1 pr-6">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400">
                          {formatPrice(item.product.price)} / dona
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-slate-200/80 rounded-lg overflow-hidden bg-white">
                          <button
                            onClick={() => onUpdateQty(item.product.id, -1)}
                            className="px-2 py-0.5 text-xs bg-slate-50 hover:bg-slate-100 text-slate-600"
                            id="btn-qty-minus"
                          >
                            -
                          </button>
                          <span className="px-2.5 py-0.5 text-xs font-mono font-bold text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, 1)}
                            className="px-2 py-0.5 text-xs bg-slate-50 hover:bg-slate-100 text-slate-600"
                            id="btn-qty-plus"
                          >
                            +
                          </button>
                        </div>

                        {/* Calculated price */}
                        <span className="text-xs font-mono font-bold text-slate-700">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Delete action button */}
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-500 rounded-md transition"
                      id={`btn-remove-${item.product.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}

            {cartItems.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50/50">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-slate-500 font-mono">
                    <span>Jihozlar summasi:</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 font-mono">
                    <span>Yetkazib berish (simulyatsiya):</span>
                    <span className="text-emerald-600 font-bold">BEPUL</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-slate-200/60 font-display">
                    <span className="font-bold text-slate-800">Umumiy summa:</span>
                    <span className="text-xl font-mono font-black text-electro-blue-700">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={onClearCart}
                    className="py-3 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold tracking-wider uppercase transition cursor-pointer"
                    id="btn-clear-cart"
                  >
                    Tozalash
                  </button>

                  <button
                    onClick={() => setStep('checkout')}
                    className="py-3 rounded-xl bg-gradient-to-r from-electro-blue-600 to-electro-blue-800 text-white font-bold text-xs tracking-wider uppercase hover:shadow shadow-electro-blue-200 transition flex items-center justify-center gap-1.5 cursor-pointer"
                    id="btn-go-checkout"
                  >
                    <span>BUYURTMA BERISH</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: CHECKOUT INFORMATION FORM */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="text-xs text-electro-blue-600 font-bold flex items-center gap-1 mb-2 hover:underline cursor-pointer"
              >
                ← Savatga qaytish
              </button>

              <h4 className="text-md font-display font-extrabold text-slate-800 mb-3 border-b border-slate-100 pb-2">
                Yetkazib berish ma'lumotlari
              </h4>

              {/* Input name */}
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500 block">ISM VA FAMILIYANGIZ *</label>
                <input
                  type="text"
                  required
                  placeholder="Ismingizni kiriting"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electro-blue-400 bg-slate-50/50"
                  id="checkout-name"
                />
              </div>

              {/* Input phone */}
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500 block">TELEFON RAQAMINGIZ *</label>
                <input
                  type="tel"
                  required
                  placeholder="+998 (90) 123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electro-blue-400 bg-slate-50/50"
                  id="checkout-phone"
                />
              </div>

              {/* Delivery method selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 block">YETKAZIB BERISH TURI</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`py-2 px-3 border rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'bg-electro-blue-50 border-electro-blue-400 text-electro-blue-700'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    Kuryer orqali
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`py-2 px-3 border rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'bg-electro-blue-50 border-electro-blue-400 text-electro-blue-700'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Do'kondan olib ketish
                  </button>
                </div>
              </div>

              {/* Address input (if courier delivery active) */}
              {deliveryType === 'delivery' && (
                <div className="space-y-1 select-none">
                  <label className="text-xs font-mono text-slate-500 block">YETKAZIB BERISH MANZILI *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Viloyat, shahar, ko'cha, xonadon raqami"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-electro-blue-400 bg-slate-50/50 resize-none"
                    id="checkout-address"
                  />
                </div>
              )}

              {/* Payment method selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-500 block">TO'LOV TIZIMI</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('click')}
                    className={`py-2 px-1 border rounded-xl text-xs font-black tracking-tighter text-center transition cursor-pointer ${
                      paymentMethod === 'click'
                        ? 'bg-electro-blue-50 border-electro-blue-400 text-cyan-600 shadow-sm'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    CLICK
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('payme')}
                    className={`py-2 px-1 border rounded-xl text-xs font-black tracking-tighter text-center transition cursor-pointer ${
                      paymentMethod === 'payme'
                        ? 'bg-electro-blue-50 border-cyan-400 text-teal-600 shadow-sm'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    PAYME
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-2 px-1 border rounded-xl text-xs font-bold leading-none text-center transition cursor-pointer flex flex-col items-center justify-center ${
                      paymentMethod === 'cash'
                        ? 'bg-electro-blue-50 border-electro-blue-400 text-slate-800 shadow-sm'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                  >
                    <span>NAQD</span>
                    <span className="text-[8px] font-normal mt-0.5">Qabul qilganda</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom calculation & Submit button */}
            <div className="p-5 border-t border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-baseline mb-4 font-display">
                <span className="text-sm font-bold text-slate-700">Tasdiqlash summasi:</span>
                <span className="text-xl font-mono font-black text-electro-blue-800">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-sans font-bold text-sm tracking-wider uppercase hover:shadow shadow-emerald-100 transition duration-250 cursor-pointer"
                id="btn-submit-order"
              >
                BUYURTMANI TASDIQLASH
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER SUCCESS & SIMULATED TRACKING STATUS */}
        {step === 'success' && receiptOrder && (
          <div className="flex-1 flex flex-col justify-between overflow-y-auto p-6 text-center select-none">
            <div className="my-auto space-y-6">
              
              {/* Massive animated success icon circles */}
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="absolute inset-0 bg-emerald-50 rounded-full"
                />
                
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 2], opacity: [0.4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                    className="absolute inset-0 border-2 border-emerald-400 rounded-full"
                  />
                ))}

                <CheckCircle className="w-12 h-12 text-emerald-500 relative z-10" />
              </div>

              <div>
                <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                  BUYURTMA QABUL QILINDI
                </span>
                
                <h3 className="font-display font-extrabold text-slate-800 text-xl mt-3">
                  Rahmat, {receiptOrder.customerName}!
                </h3>
                
                <p className="text-xs text-slate-500 font-mono mt-1">
                  Buyurtma kodi: <strong className="text-slate-800 font-black">{receiptOrder.id}</strong>
                </p>
              </div>

              {/* SIMULATED TRACKING PROGRESS BLOCK */}
              <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl text-left space-y-4">
                <h5 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  DISPЕTChЕR TASDIQLASH JARAYONI:
                </h5>

                <div className="space-y-3">
                  {/* Phase 0: Receiving */}
                  <div className="flex items-start gap-2.5">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5 ${
                      processingPhase >= 0 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {processingPhase > 0 ? "✓" : "1"}
                    </span>
                    <div>
                      <span className={`text-xs font-semibold block ${processingPhase >= 0 ? 'text-slate-800' : 'text-slate-400'}`}>
                        Qabul qilindi va tizimlashtirildi
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono">
                        Vaqti: {receiptOrder.date}
                      </span>
                    </div>
                  </div>

                  {/* Phase 1: verification check */}
                  <div className="flex items-start gap-2.5">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5 ${
                      processingPhase >= 1 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {processingPhase > 1 ? "✓" : processingPhase === 1 ? "●" : "2"}
                    </span>
                    <div>
                      <span className={`text-xs font-semibold block ${processingPhase >= 1 ? 'text-slate-800' : 'text-slate-400'}`}>
                        Ombordagi tovarlar zaxirasini band qilish
                      </span>
                      {processingPhase === 1 && (
                        <span className="text-[9px] text-electro-blue-500 block font-mono animate-pulse">
                          MUTAI avtomatlar ombori javobini kutmoqda...
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Phase 2: operator approval */}
                  <div className="flex items-start gap-2.5">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5 ${
                      processingPhase >= 2 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {processingPhase >= 2 ? "✓" : "3"}
                    </span>
                    <div>
                      <span className={`text-xs font-semibold block ${processingPhase >= 2 ? 'text-slate-800' : 'text-slate-400'}`}>
                        Menejer qo'ng'irog'iga tayyorlanmoqda
                      </span>
                      {processingPhase >= 2 && (
                        <span className="text-[10px] text-emerald-600 block font-medium flex items-center gap-1 mt-0.5 animate-bounce">
                          <PhoneCall className="w-3 h-3 text-emerald-500" />
                          Tez orada aloqaga chiqamiz (+998 {receiptOrder.phone})
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-mono italic max-w-xs mx-auto">
                Sizning buyurtma tafsilotlaringiz xavfsiz va maxfiy tarzda saqlandi. Simulyatsiya jarayoni faol.
              </div>
            </div>

            <button
              onClick={resetDrawer}
              className="mt-6 w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold text-xs tracking-wider uppercase transition cursor-pointer"
              id="btn-complete-checkout"
            >
              ASOSIY DO'KONGA QAYTISH
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
};
