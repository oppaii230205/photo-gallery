/**
 * PhotoCard Component
 * Minimalist photo card with elegant hover effect
 */

import { Link } from "react-router-dom";
import { getImageUrl } from "../services/photoService";
import { useState } from "react";

const PhotoCard = ({ photo }) => {
  const { id, author, width, height } = photo;
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link to={`/photos/${id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm hover:shadow-2xl transition-all duration-700 ease-out">
        {/* Loading Progress Bar */}
        {!imageLoaded && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-neutral-200 z-10">
            <div
              className="h-full bg-neutral-900 animate-[loading_2s_ease-in-out_infinite]"
              style={{ width: "60%" }}
            ></div>
          </div>
        )}

        {/* Refined Skeleton Loader with Shimmer */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-linear-to-br from-neutral-100 via-neutral-200 to-neutral-100">
            <div
              className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"
              style={{ backgroundSize: "200% 100%" }}
            ></div>
          </div>
        )}

        {/* Thumbnail Image with Sophisticated Transitions */}
        <img
          src={getImageUrl(id, 600, Math.round(600 * (height / width)))}
          alt={`${author}'s Photography`}
          className={`w-full h-auto transition-all duration-700 ease-out ${
            imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
          } group-hover:scale-[1.05]`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />

        {/* Elegant Gradient Overlay - Always visible but subtle */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Author Name - Always Visible */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="transform translate-y-0 transition-all duration-500 ease-out">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                <span className="text-white font-semibold text-xs">
                  {author.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm tracking-wide drop-shadow-lg">
                  {author}
                </p>
                <p className="text-white/80 text-xs font-light tracking-wider">
                  Photographer
                </p>
              </div>
            </div>

            {/* Metadata - Shown on Hover */}
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-2 group-hover:translate-y-0">
              <div className="flex items-center space-x-4 text-white/70 text-xs">
                <div className="flex items-center space-x-1.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>
                    {width} × {height}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span>View Details</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default PhotoCard;
