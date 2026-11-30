import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-white py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center text-zinc-400 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Back to Home
        </Link>

        <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
        <p className="text-zinc-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing our website and booking our services or equipment, you agree to be bound by these Terms of Service and all applicable laws and regulations in Kenya.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Equipment Rentals</h2>
            <p>
              All equipment rentals are subject to the following conditions:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>ID Verification:</strong> A valid National ID or Passport is strictly required upon collection or delivery.</li>
              <li><strong>Deposits:</strong> A 50% deposit is required to confirm all bookings. The balance is due before the equipment is released.</li>
              <li><strong>Damage/Loss:</strong> The renter is fully liable for any loss, theft, or damage to the equipment during the rental period (beyond normal wear and tear).</li>
              <li><strong>Late Returns:</strong> Late returns will incur an additional charge equivalent to the daily rate for each additional day.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Bookings and Cancellations</h2>
            <p>
              Bookings are only confirmed once the deposit is received. Cancellations made less than 48 hours before the hire date may result in forfeiture of the deposit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Drone Operations</h2>
            <p>
              All drone services are conducted in compliance with the Kenya Civil Aviation Authority (KCAA) regulations. Clients are responsible for securing any necessary permissions for flights over restricted or private property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Limitation of Liability</h2>
            <p>
              In no event shall Lex Media be liable for any indirect, incidental, or consequential damages arising out of the use of our services or equipment.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-sm text-zinc-500">
          <p>
            Read our <Link href="/privacy" className="text-amber-400 hover:underline">Privacy Policy</Link> as well.
          </p>
        </div>
      </div>
    </div>
  );
}