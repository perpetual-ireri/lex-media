import Link from "next/link";
import { ArrowLeft, Video } from "lucide-react";

export default function DroneServicesPage() {
  return (
    <div className="min-h-screen bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Link 
          href="/#services" 
          className="inline-flex items-center text-zinc-400 hover:text-amber-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Back to Services
        </Link>

        <div className="mb-12">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-sm mb-4">Our Work</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Drone Aerial Services</h1>
          <p className="text-white/70 max-w-2xl text-lg">
            Breathtaking aerial photography & videography, drone mapping, inspections, and surveying. Watch our latest aerial projects below.
          </p>
        </div>

        {/* 
          =========================================
          VIDEO GRID COMMENTED OUT 
          (To enable later, replace this block with your video mapping code)
          =========================================
        
        <div className="grid md:grid-cols-2 gap-8">
          {droneVideos.map((video) => (
            <div key={video.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group">
              <div className="relative aspect-video bg-black">
                <video controls className="w-full h-full object-cover">
                  <source src={video.src} type="video/mp4" />
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        */}

        {/* Placeholder UI instead of videos */}
        <div className="w-full py-24 flex flex-col items-center justify-center bg-zinc-900/50 border border-zinc-800 border-dashed rounded-2xl">
          <Video size={48} className="text-zinc-600 mb-4" />
          <h3 className="text-xl font-bold text-zinc-300">Video Showcase Coming Soon</h3>
          <p className="text-zinc-500 mt-2 max-w-md text-center">
            We are currently updating our aerial portfolio. Please contact us directly to see examples of our drone work.
          </p>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Drone Footage for Your Project?</h2>
          <p className="text-white/60 mb-6">We are fully KCAA compliant and ready to deploy.</p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-4 bg-amber-400 text-black font-semibold rounded-full hover:bg-amber-300 transition"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </div>
  );
}