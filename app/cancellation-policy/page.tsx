import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";

export default function CancellationPolicy() {
  return (
    <div className="min-h-screen bg-black text-white py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center text-zinc-400 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Back to Home
        </Link>

        <h1 className="text-4xl font-bold mb-2">Cancellation Policy</h1>
        <p className="text-zinc-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="bg-amber-400/10 border border-amber-400/30 p-6 rounded-2xl mb-10 flex gap-4 items-start">
          <AlertCircle className="text-amber-400 shrink-0 mt-1" size={24} />
          <div>
            <h3 className="text-amber-400 font-bold mb-1">Summary</h3>
            <p className="text-amber-400/80 text-sm">
              Cancellations made 48 hours or more before the booking date will receive a full refund of their deposit. Cancellations made within 48 hours will forfeit the deposit.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Equipment Rentals</h2>
            <p>Because equipment is reserved and prepped specifically for your dates, the following cancellation terms apply to all equipment hire bookings:</p>
            <ul className="list-disc pl-6 mt-4 space-y-3">
              <li>
                <strong className="text-white">More than 48 hours notice:</strong> Full refund of the 50% deposit.
              </li>
              <li>
                <strong className="text-white">Less than 48 hours notice:</strong> The 50% deposit is non-refundable.
              </li>
              <li>
                <strong className="text-white">No-show on collection day:</strong> The booking is considered cancelled, and the full deposit is forfeited.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Production & Creative Services</h2>
            <p>For video production, photography, drone services, and digital marketing projects, cancellation fees cover pre-production time and crew scheduling:</p>
            <ul className="list-disc pl-6 mt-4 space-y-3">
              <li>
                <strong className="text-white">7+ days before shoot:</strong> Full refund of any deposits paid.
              </li>
              <li>
                <strong className="text-white">3 to 6 days before shoot:</strong> 50% of the deposit is retained to cover pre-production costs.
              </li>
              <li>
                <strong className="text-white">Less than 48 hours before shoot:</strong> The full deposit is non-refundable.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Rescheduling</h2>
            <p>
              We understand that things happen. If you need to reschedule rather than cancel, please contact us at least 48 hours in advance. We will gladly move your booking to a new date without penalty, subject to equipment and crew availability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Weather & Unforeseen Circumstances</h2>
            <p>
              If a shoot cannot proceed due to severe weather conditions (especially for drone operations) or other unavoidable circumstances, we will work with you to reschedule at no extra cost.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. How to Cancel</h2>
            <p>
              To cancel a booking, please contact us immediately via phone or email:
              <br /><br />
              <strong className="text-amber-400">Email:</strong> lexmedia001@email.com
              <br />
              <strong className="text-amber-400">Phone:</strong> +254 795665275
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-sm text-zinc-500 flex gap-4">
          <Link href="/terms" className="text-amber-400 hover:underline">Terms of Service</Link>
          <Link href="/privacy" className="text-amber-400 hover:underline">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}