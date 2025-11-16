/**
 * PhotoDetail Component
 * Clean, minimalist photo detail page
 */

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchPhotoById, getFullImageUrl } from "../services/photoService";
import LoadingSpinner from "./LoadingSpinner";

const PhotoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const loadPhoto = async () => {
      setLoading(true);
      setError(null);

      try {
        const photoData = await fetchPhotoById(id);
        setPhoto(photoData);
      } catch (err) {
        setError("Failed to load photo details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPhoto();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 border-3 border-neutral-200 rounded-full"></div>
            <div
              className="absolute inset-0 border-3 border-transparent border-t-neutral-900 rounded-full animate-spin"
              style={{ animationDuration: "0.8s" }}
            ></div>
          </div>
          <p className="text-sm font-medium text-neutral-600">
            Loading artwork...
          </p>
        </div>
      </div>
    );
  }

  if (error || !photo) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <p className="text-red-600 mb-8 text-lg">
            {error || "Photo not found"}
          </p>
          <button
            onClick={() => navigate("/photos")}
            className="px-8 py-3 bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-all duration-300 font-medium"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Minimalist Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-white/70 backdrop-blur-md border-b border-black/5"></div>
        <div className="relative max-w-screen-2xl mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-24">
            {/* Back Button */}
            <button
              onClick={() => navigate("/photos")}
              className="group flex items-center gap-3 px-4 py-2.5 -ml-4 rounded-full hover:bg-black/5 transition-all duration-500"
            >
              <svg
                className="w-5 h-5 text-black/60 group-hover:text-black transition-all duration-500 group-hover:-translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="text-sm font-semibold text-black/80 group-hover:text-black transition-colors duration-500">
                Back
              </span>
            </button>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <a
                href={photo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-black/70 hover:text-black rounded-full hover:bg-black/5 transition-all duration-500"
              >
                <span>View Source</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
              <a
                href={photo.download_url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-6 py-2.5 bg-black text-white rounded-full hover:bg-black/90 transition-all duration-500 text-sm font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30 hover:scale-[1.02]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-16 py-12 lg:py-20">
          {/* Hero Image Section */}
          <div className="mb-16 lg:mb-24">
            <div className="relative mx-auto" style={{ maxWidth: "1400px" }}>
              {/* Image Container with Elegant Shadow */}
              <div className="relative group">
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-black/2 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-5">
                        <div className="relative w-14 h-14 mx-auto">
                          <div className="absolute inset-0 border-[3px] border-black/10 rounded-full"></div>
                          <div
                            className="absolute inset-0 border-[3px] border-transparent border-t-black rounded-full animate-spin"
                            style={{ animationDuration: "1.2s" }}
                          ></div>
                        </div>
                        <p className="text-sm font-medium text-black/50">
                          Loading artwork
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <img
                  src={getFullImageUrl(photo.id)}
                  alt={photo.title || `${photo.author}'s Photography`}
                  className={`w-full h-auto rounded-lg shadow-2xl shadow-black/10 transition-all duration-1000 ${
                    imageLoaded
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[0.98]"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                />

                {/* Floating Info Badge */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
                  <div className="px-5 py-2.5 bg-white/95 backdrop-blur-2xl rounded-full shadow-xl shadow-black/10 border border-black/5">
                    <p className="text-xs font-bold text-black/70 tracking-wide">
                      {photo.width} × {photo.height}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Information Grid */}
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left Column */}
              <div className="space-y-12">
                {/* Title & Badge */}
                <div className="space-y-6">
                  <div className="inline-block">
                    <div className="px-4 py-1.5 bg-black text-white rounded-full">
                      <span className="text-[10px] font-bold tracking-[0.15em] uppercase">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div>
                    <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-black tracking-tight leading-[0.95] mb-4">
                      {photo.title || `${photo.author}'s Masterpiece`}
                    </h1>
                    <p className="text-xl text-black/40 font-medium tracking-wide">
                      Fine Art Photography
                    </p>
                  </div>
                </div>

                {/* Artist Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-black/10"></div>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/30">
                      Artist
                    </span>
                    <div className="h-px flex-1 bg-black/10"></div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="relative shrink-0">
                      <div className="w-20 h-20 rounded-full bg-linear-to-br from-black/90 to-black/70 flex items-center justify-center ring-4 ring-black/5 shadow-xl shadow-black/10">
                        <span className="text-white font-bold text-3xl">
                          {photo.author.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full ring-4 ring-white shadow-lg"></div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-black mb-1 tracking-tight">
                        {photo.author}
                      </h2>
                      <p className="text-sm font-medium text-black/40 tracking-wide">
                        Professional Photographer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-black/30"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M4 6h16M4 12h16M4 18h7"
                      />
                    </svg>
                    <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/40">
                      Description
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-black/60 font-normal">
                    {photo.description ||
                      `This stunning photograph captures a moment of pure artistic vision. ${photo.author} demonstrates exceptional skill in composition, lighting, and timing. The image showcases the photographer's unique perspective and creative approach to visual storytelling, making it a remarkable piece in contemporary photography.`}
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-12">
                {/* Technical Specs */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-black/10"></div>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/30">
                      Specifications
                    </span>
                    <div className="h-px flex-1 bg-black/10"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-black/30">
                        Resolution
                      </p>
                      <p className="text-3xl font-bold text-black tracking-tight">
                        {photo.width}
                        <span className="text-black/30 mx-1.5">×</span>
                        {photo.height}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-black/30">
                        Aspect Ratio
                      </p>
                      <p className="text-3xl font-bold text-black tracking-tight">
                        {(photo.width / photo.height).toFixed(2)}
                        <span className="text-black/30">:1</span>
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-black/30">
                        Format
                      </p>
                      <p className="text-3xl font-bold text-black tracking-tight">
                        JPEG
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-black/30">
                        Image ID
                      </p>
                      <p className="text-3xl font-bold text-black tracking-tight font-mono">
                        #{photo.id}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metadata Cards */}
                <div className="grid gap-4">
                  <div className="group p-6 rounded-lg bg-black/2 hover:bg-black/4 border border-black/5 transition-all duration-500 hover:shadow-lg hover:shadow-black/5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-black/40 uppercase tracking-wider">
                          Dimensions
                        </p>
                        <p className="text-lg font-bold text-black">
                          {photo.width} × {photo.height} pixels
                        </p>
                      </div>
                      <svg
                        className="w-5 h-5 text-black/20 group-hover:text-black/40 transition-colors duration-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="group p-6 rounded-lg bg-black/2 hover:bg-black/4 border border-black/5 transition-all duration-500 hover:shadow-lg hover:shadow-black/5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-black/40 uppercase tracking-wider">
                          Quality
                        </p>
                        <p className="text-lg font-bold text-black">
                          High Resolution
                        </p>
                      </div>
                      <svg
                        className="w-5 h-5 text-black/20 group-hover:text-black/40 transition-colors duration-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Mobile Source Link */}
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:hidden flex items-center justify-center gap-3 w-full px-6 py-4 border-2 border-black/10 text-black/70 font-semibold rounded-full hover:border-black/30 hover:bg-black/2 transition-all duration-500"
                >
                  <span>View Original Source</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PhotoDetail;
