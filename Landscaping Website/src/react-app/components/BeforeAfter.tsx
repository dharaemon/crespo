import { useState } from 'react';
import ImageWithFallback from './ImageWithFallback';

interface BeforeAfterProps {
  beforeAsset: number;
  afterAsset: number;
  beforeAlt: string;
  afterAlt: string;
}

export default function BeforeAfter({ beforeAsset, afterAsset, beforeAlt, afterAlt }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'click') return;
    
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div className="bg-gradient-to-b from-green-50/30 to-white py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-semibold text-green-800 mb-4">
            See the Transformation
          </h2>
          <p className="text-xl text-gray-700">
            Real results from our landscape projects
          </p>
        </div>

        <div
          className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl cursor-col-resize select-none"
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleMove}
          onClick={handleMove}
        >
          {/* After Image */}
          <div className="absolute inset-0">
            <ImageWithFallback
              assetNumber={afterAsset}
              alt={afterAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
              After
            </div>
          </div>

          {/* Before Image with Clip */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <ImageWithFallback
              assetNumber={beforeAsset}
              alt={beforeAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
              Before
            </div>
          </div>

          {/* Slider */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
              <div className="flex space-x-1">
                <div className="w-0.5 h-6 bg-gray-400"></div>
                <div className="w-0.5 h-6 bg-gray-400"></div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-600 mt-6 text-sm">
          Drag the slider to see the before and after
        </p>
      </div>
    </div>
  );
}
