import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center text-zinc-400 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Back to Home
        </Link>

        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-zinc-500 mb-10">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Information We Collect</h2>
            <p>
              At Lex Media, we collect information you provide directly to us when you request a quote, book equipment, or contact us. This may include your name, email address, phone number, physical address, and National ID or Passport details (required for equipment rentals).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Process your equipment rental bookings and generate invoices.</li>
              <li>Communicate with you regarding your projects and bookings.</li>
              <li>Verify your identity for security purposes before releasing rental equipment.</li>
              <li>Send you marketing communications (only if you have opted in).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect the personal information we collect. Your ID verification data is securely stored and is only accessed by authorized Lex Media staff for the purpose of processing your rental.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Sharing of Information</h2>
            <p>
              We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners and trusted affiliates.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              <strong className="text-amber-400">Email:</strong> lexmedia001@email.com
              <br />
              <strong className="text-amber-400">Phone:</strong> +254 795665275
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-sm text-zinc-500">
          <p>
            Read our <Link href="/terms" className="text-amber-400 hover:underline">Terms of Service</Link> as well.
          </p>
        </div>
      </div>
    </div>
  );
}