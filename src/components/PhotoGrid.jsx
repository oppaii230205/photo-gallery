/**
 * PhotoGrid Component
 * Clean, minimalist photo gallery with masonry layout
 */

import { useState, useEffect, useCallback, useRef } from "react";
import { fetchPhotos } from "../services/photoService";
import PhotoCard from "./PhotoCard";
import LoadingSpinner from "./LoadingSpinner";

const PhotoGrid = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const observer = useRef();

  // Last element ref for infinite scroll
  const lastPhotoElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  // Fetch photos when page changes
  useEffect(() => {
    const loadPhotos = async () => {
      if (!hasMore) return;

      setLoading(true);
      setError(null);

      try {
        const newPhotos = await fetchPhotos(page);

        if (newPhotos.length === 0) {
          setHasMore(false);
        } else {
          setPhotos((prevPhotos) => [...prevPhotos, ...newPhotos]);
        }
      } catch (err) {
        setError("Failed to load photos. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, [page, hasMore]);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Refined Header with Professional Typography */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-200/60 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <div>
              <h1 className="text-2xl font-light tracking-tight text-neutral-900 mb-0.5">
                Gallery
              </h1>
              <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase">
                Curated Collection
              </p>
            </div>
            <div className="flex items-center space-x-8">
              <div className="text-sm font-medium text-neutral-600">
                <span className="text-neutral-900 font-semibold">
                  {photos.length}
                </span>
                <span className="ml-1.5 text-neutral-400">
                  {photos.length === 1 ? "Image" : "Images"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Refined Spacing */}
      <main className="max-w-[1600px] mx-auto px-8 lg:px-12 py-12">
        {error && (
          <div className="mb-12 p-6 bg-red-50/50 border border-red-100 rounded-xl text-red-700 text-sm font-medium backdrop-blur-sm">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-3 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Sophisticated Masonry Grid with Stagger Animation */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8">
          {photos.map((photo, index) => {
            const isLast = photos.length === index + 1;
            return (
              <div
                ref={isLast ? lastPhotoElementRef : null}
                key={photo.id}
                className="break-inside-avoid mb-8 animate-fadeInUp"
                style={{
                  animationDelay: `${(index % 12) * 50}ms`,
                  animationFillMode: "both",
                }}
              >
                <PhotoCard photo={photo} index={index} />
              </div>
            );
          })}
        </div>

        {/* Inline Loading Indicator - Non-intrusive */}
        {loading && photos.length > 0 && (
          <div className="flex justify-center py-12">
            <div className="flex items-center space-x-3 px-6 py-3 bg-white rounded-full shadow-lg">
              <div className="relative w-5 h-5">
                <div className="absolute inset-0 border-2 border-neutral-200 rounded-full"></div>
                <div
                  className="absolute inset-0 border-2 border-transparent border-t-neutral-900 rounded-full animate-spin"
                  style={{ animationDuration: "0.8s" }}
                ></div>
              </div>
              <span className="text-sm font-medium text-neutral-600">
                Loading more...
              </span>
            </div>
          </div>
        )}

        {/* Initial Loading State */}
        {loading && photos.length === 0 && <LoadingSpinner />}

        {!hasMore && photos.length > 0 && (
          <div className="text-center py-20">
            <div className="inline-block">
              <div className="w-16 h-px bg-neutral-200 mx-auto mb-6"></div>
              <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase">
                End of Collection
              </p>
            </div>
          </div>
        )}

        {photos.length === 0 && !loading && (
          <div className="text-center py-32">
            <svg
              className="w-16 h-16 text-neutral-300 mx-auto mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm font-medium text-neutral-400 tracking-wide">
              No images available
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default PhotoGrid;
