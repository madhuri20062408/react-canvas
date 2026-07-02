import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';

const Canvas = forwardRef(({ tool, color, brushSize, onSnapshot }, ref) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  // For shape drawing preview
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const snapshotRef = useRef(null);

  useImperativeHandle(ref, () => ({
    clearCanvas: () => {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      context.clearRect(0, 0, canvas.width, canvas.height);
      onSnapshot(canvas.toDataURL());
    },
    undo: (snapshotDataUrl) => {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      context.clearRect(0, 0, canvas.width, canvas.height);
      
      if (snapshotDataUrl) {
        const img = new Image();
        img.src = snapshotDataUrl;
        img.onload = () => {
          context.drawImage(img, 0, 0, canvas.width / 2, canvas.height / 2);
        };
      }
    },
    loadDrawing: (dataUrl) => {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      context.clearRect(0, 0, canvas.width, canvas.height);
      
      const img = new Image();
      img.src = dataUrl;
      img.onload = () => {
        context.drawImage(img, 0, 0, canvas.width / 2, canvas.height / 2);
        onSnapshot(canvas.toDataURL());
      };
    },
    getDataURL: () => {
      return canvasRef.current.toDataURL('image/png');
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    
    // Setup for High-DPI displays
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const context = canvas.getContext('2d');
    context.scale(2, 2);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    contextRef.current = context;

    // Initial snapshot of blank canvas
    onSnapshot(canvas.toDataURL());
    
    const handleResize = () => {
       // Optional: implement resize logic if needed, but it's tricky with canvas data
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Run only once

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    return { x, y };
  };

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);
    const context = contextRef.current;
    const canvas = canvasRef.current;
    
    // Save current canvas state for previewing shapes (line, rect)
    snapshotRef.current = context.getImageData(0, 0, canvas.width, canvas.height);

    context.beginPath();
    context.moveTo(x, y);
    setStartPos({ x, y });
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const { x, y } = getCoordinates(e);
    const context = contextRef.current;
    const canvas = canvasRef.current;

    context.lineWidth = brushSize;
    context.strokeStyle = color;
    
    if (tool === 'eraser') {
      context.globalCompositeOperation = 'destination-out';
    } else {
      context.globalCompositeOperation = 'source-over';
    }

    if (tool === 'pen' || tool === 'eraser') {
      context.lineTo(x, y);
      context.stroke();
    } else if (tool === 'line') {
      // Restore previous state before drawing the line preview
      context.putImageData(snapshotRef.current, 0, 0);
      context.beginPath();
      context.moveTo(startPos.x, startPos.y);
      context.lineTo(x, y);
      context.stroke();
    } else if (tool === 'rectangle') {
      // Restore previous state before drawing the rectangle preview
      context.putImageData(snapshotRef.current, 0, 0);
      context.beginPath();
      context.rect(startPos.x, startPos.y, x - startPos.x, y - startPos.y);
      context.stroke();
    }
  };

  const finishDrawing = () => {
    if (!isDrawing) return;
    
    const context = contextRef.current;
    context.closePath();
    setIsDrawing(false);
    
    // Capture snapshot for history
    const canvas = canvasRef.current;
    onSnapshot(canvas.toDataURL());
  };

  return (
    <div className="w-full h-full relative border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
      <canvas
        ref={canvasRef}
        data-testid="drawing-canvas"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={finishDrawing}
        onMouseLeave={finishDrawing}
        // Support touch devices
        onTouchStart={(e) => startDrawing(e.touches[0])}
        onTouchMove={(e) => {
          // Prevent scrolling while drawing
          if(isDrawing) e.preventDefault(); 
          draw(e.touches[0]);
        }}
        onTouchEnd={finishDrawing}
        className="touch-none absolute inset-0 w-full h-full cursor-crosshair bg-transparent"
      />
    </div>
  );
});

export default Canvas;
