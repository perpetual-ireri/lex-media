import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    // Added explicit bg-black and text-white just in case
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <CheckCircle size={64} className="text-green-500" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
        <p className="text-zinc-400 mb-8">
          Thank you for your booking. An invoice has been generated and sent to your email. 
          We will contact you shortly to arrange payment and collection/delivery details.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-amber-400 text-black font-semibold rounded-lg hover:bg-amber-300 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}