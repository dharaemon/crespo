import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Animate progress bar from 0 to 100
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = 100 / steps;
    const stepDuration = duration / steps;

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        // Start fade out after progress completes
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(onComplete, 600);
        }, 300);
      }
      setProgress(currentProgress);
    }, stepDuration);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-600 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center max-w-md w-full px-8">
        {/* Logo */}
        <div className="inline-block mb-6 animate-fade-in">
          <Leaf className="w-20 h-20 text-green-600" strokeWidth={1.5} />
        </div>
        
        {/* Company Name */}
        <h1 className="text-4xl font-serif font-semibold text-green-800 mb-8 animate-fade-in">
          Crespo Landscaping
        </h1>
        
        {/* Progress Bar Container */}
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          {/* Progress Bar Fill */}
          <div
            className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          >
            {/* Shimmer effect */}
            <div className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
        </div>
        
        {/* Loading text */}
        <p className="text-green-600 text-sm font-medium mt-4 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}
