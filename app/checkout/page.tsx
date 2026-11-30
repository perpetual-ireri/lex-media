"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Calendar, Truck, MapPin, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();

  // State for booking details
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [days, setDays] = useState(1);

  // Calculate days whenever dates change
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays > 0 ? diffDays : 1);
    }
  }, [startDate, endDate]);

  // If cart is empty, redirect back to cart page
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/cart" className="text-amber-400 hover:underline">
          Go back to cart
        </Link>
      </div>
    );
  }

  // Calculate final total based on days
  const dailyTotal = cartTotal;
  const grandTotal = dailyTotal * days;
  const depositAmount = grandTotal * 0.5; // 50% deposit as mentioned on live site

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to create booking
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart(); // Clear cart after successful booking
      router.push("/checkout/success");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <Link 
          href="/cart" 
          className="inline-flex items-center text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Back to Cart
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handleConfirmBooking} className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Side: Booking Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. Hire Dates */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="text-amber-400" size={20} /> Hire Dates
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Start Date</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-400 [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">End Date</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    min={startDate} // Prevent end date before start date
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-400 [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Method */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Truck className="text-amber-400" size={20} /> Fulfillment Method
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <label
                  className={`cursor-pointer border rounded-xl p-4 flex items-start gap-3 transition ${
                    deliveryMethod === "pickup"
                      ? "border-amber-400 bg-amber-400/5"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={deliveryMethod === "pickup"}
                    onChange={() => setDeliveryMethod("pickup")}
                    className="mt-1 accent-amber-400"
                  />
                  <div>
                    <div className="font-semibold flex items-center gap-2">
                      <MapPin size={16} /> Pickup (Nairobi)
                    </div>
                    <p className="text-sm text-zinc-400 mt-1">
                      Collect from our office. Address sent after booking.
                    </p>
                  </div>
                </label>

                <label
                  className={`cursor-pointer border rounded-xl p-4 flex items-start gap-3 transition ${
                    deliveryMethod === "delivery"
                      ? "border-amber-400 bg-amber-400/5"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="delivery"
                    checked={deliveryMethod === "delivery"}
                    onChange={() => setDeliveryMethod("delivery")}
                    className="mt-1 accent-amber-400"
                  />
                  <div>
                    <div className="font-semibold flex items-center gap-2">
                      <Truck size={16} /> Delivery
                    </div>
                    <p className="text-sm text-zinc-400 mt-1">
                      We deliver and collect. Rates calculated by location.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* 3. ID Verification Notice */}
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-3">
              <ShieldCheck className="text-blue-400 shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="text-sm font-semibold text-blue-400">ID Verification Required</h3>
                <p className="text-sm text-blue-400/80 mt-1">
                  To ensure security, all rentals require a valid National ID or Passport upon collection or delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Invoice Summary</h2>
              
              <div className="space-y-3 mb-6 pb-6 border-b border-zinc-800">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-zinc-400">
                      {item.quantity}x {item.name}
                    </span>
                    <span>KES {(item.pricePerDay * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Daily Rate</span>
                  <span>KES {dailyTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Hire Duration</span>
                  <span>{days} {days === 1 ? 'day' : 'days'}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Discount (10% applied)</span>
                  <span className="text-green-400">Included</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-zinc-800 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-amber-400">
                    KES {grandTotal.toLocaleString()}
                  </span>
                </div>
                
                <div className="bg-black/50 p-3 rounded-lg border border-zinc-800">
                  <div className="flex justify-between items-center text-sm mb-1">
                    <span className="text-zinc-400">Deposit (50%)</span>
                    <span className="font-semibold">KES {depositAmount.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-zinc-500">
                    Balance due upon collection/delivery.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !startDate || !endDate}
                  className="w-full py-4 bg-amber-400 text-black font-bold rounded-xl hover:bg-amber-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processing..." : "Confirm Booking"}
                </button>
                
                {/* Legal Disclaimer Added Here */}
                <p className="text-center text-xs text-zinc-500 mt-3">
                  By confirming, you agree to our{" "}
                  <Link href="/cancellation-policy" target="_blank" className="text-amber-400 hover:underline">
                    Cancellation Policy
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}