import Link from "next/link";
import { Camera } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <Camera size={64} className="text-amber-400" />
        </div>
        <h1 className="text-6xl font-bold mb-4 text-amber-400">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Scene Not Found</h2>
        <p className="text-zinc-400 mb-8">
          It looks like the page you're looking for is out of frame. Let's get you back to the action.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-amber-400 text-black font-semibold rounded-full hover:bg-amber-300 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}