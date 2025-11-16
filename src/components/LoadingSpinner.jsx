/**
 * LoadingSpinner Component
 * Simple, minimal loading indicator
 */

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center p-16">
      {/* Sophisticated Dual-Ring Spinner */}
      <div className="relative w-12 h-12">
        {/* Outer Ring */}
        <div className="absolute inset-0 border-2 border-neutral-200 rounded-full"></div>
        {/* Animated Inner Ring */}
        <div
          className="absolute inset-0 border-2 border-transparent border-t-neutral-900 rounded-full animate-spin"
          style={{ animationDuration: "0.8s" }}
        ></div>
      </div>

      {/* Elegant Loading Text */}
      <p className="mt-6 text-xs font-medium tracking-widest text-neutral-400 uppercase animate-pulse">
        Loading
      </p>
    </div>
  );
};

export default LoadingSpinner;
