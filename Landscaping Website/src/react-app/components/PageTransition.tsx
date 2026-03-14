import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Leaf } from 'lucide-react';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {isTransitioning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-400">
          <Leaf className="w-12 h-12 text-green-500 animate-pulse" strokeWidth={1.5} />
        </div>
      )}
      <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {children}
      </div>
    </>
  );
}
