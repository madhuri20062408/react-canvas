import React from 'react';

const Gallery = ({ drawings, onSelect }) => {
  if (!drawings || drawings.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Saved Gallery</h2>
      <div 
        data-testid="gallery-container" 
        className="flex gap-4 overflow-x-auto pb-4 px-2 snap-x"
      >
        {drawings.map((drawing, index) => (
          <div 
            key={index}
            className="flex-shrink-0 w-48 h-32 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow hover:border-indigo-300 snap-center"
            onClick={() => onSelect(drawing)}
            data-testid={`gallery-item-${index}`}
          >
            <img 
              src={drawing} 
              alt={`Saved artwork ${index + 1}`} 
              className="w-full h-full object-contain bg-gray-50"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
