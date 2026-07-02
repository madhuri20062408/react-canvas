import React, { useState, useRef, useEffect } from 'react';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import Gallery from './components/Gallery';

function App() {
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [history, setHistory] = useState([]);
  const [savedDrawings, setSavedDrawings] = useState([]);
  
  const canvasRef = useRef(null);

  useEffect(() => {
    // Load gallery from Local Storage
    const saved = localStorage.getItem('savedDrawings');
    if (saved) {
      try {
        setSavedDrawings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved drawings");
      }
    }

    // Expose for testing
    window.getCanvasDataURL = () => {
      if (canvasRef.current) {
        return canvasRef.current.getDataURL();
      }
      return null;
    };
  }, []);

  const handleSnapshot = (dataUrl) => {
    // Keep up to 20 history states
    setHistory(prev => {
      // Don't save duplicate consecutive states
      if (prev.length > 0 && prev[prev.length - 1] === dataUrl) {
        return prev;
      }
      const newHistory = [...prev, dataUrl];
      if (newHistory.length > 20) newHistory.shift();
      return newHistory;
    });
  };

  const handleClear = () => {
    if (canvasRef.current) {
      canvasRef.current.clearCanvas();
    }
  };

  const handleUndo = () => {
    if (history.length > 1) {
      // Pop current state
      const newHistory = [...history];
      newHistory.pop();
      setHistory(newHistory);
      
      // Load previous state
      const previousState = newHistory[newHistory.length - 1];
      if (canvasRef.current) {
        canvasRef.current.undo(previousState);
      }
    } else if (history.length === 1) {
      // Only initial blank state left
      if (canvasRef.current) {
         canvasRef.current.undo(history[0]);
      }
    }
  };

  const handleSave = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.getDataURL();
      const updatedDrawings = [...savedDrawings, dataUrl];
      setSavedDrawings(updatedDrawings);
      localStorage.setItem('savedDrawings', JSON.stringify(updatedDrawings));
    }
  };

  const handleExport = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.getDataURL();
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'my-drawing.png';
      a.click();
    }
  };

  const loadGalleryItem = (dataUrl) => {
    if (canvasRef.current) {
      canvasRef.current.loadDrawing(dataUrl);
      // Reset history with the loaded drawing
      setHistory([dataUrl]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 p-6 font-sans">
      <header className="mb-6 flex justify-between items-center px-2">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          ZoneIn Studio
        </h1>
        <p className="text-sm font-medium text-gray-500">Interactive Canvas Engine</p>
      </header>

      <Toolbar 
        tool={tool} 
        setTool={setTool} 
        color={color} 
        setColor={setColor} 
        brushSize={brushSize} 
        setBrushSize={setBrushSize}
        onClear={handleClear}
        onUndo={handleUndo}
        onSave={handleSave}
        onExport={handleExport}
      />
      
      <main className="flex-grow flex flex-col min-h-0">
        <div className="flex-grow relative h-full">
          <Canvas 
            ref={canvasRef}
            tool={tool} 
            color={color} 
            brushSize={brushSize} 
            onSnapshot={handleSnapshot}
          />
        </div>
        <Gallery drawings={savedDrawings} onSelect={loadGalleryItem} />
      </main>
    </div>
  );
}

export default App;
