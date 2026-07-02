import React from 'react';

const Toolbar = ({
  tool,
  setTool,
  color,
  setColor,
  brushSize,
  setBrushSize,
  onClear,
  onUndo,
  onSave,
  onExport
}) => {
  return (
    <div className="flex flex-wrap gap-4 items-center p-4 bg-white shadow-md rounded-xl mb-4 w-full">
      {/* Tools Group */}
      <div className="flex gap-2 p-2 bg-gray-50 rounded-lg shadow-inner">
        <button
          data-testid="tool-pen"
          onClick={() => setTool('pen')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            tool === 'pen' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-700 hover:bg-gray-200'
          }`}
        >
          Pen
        </button>
        <button
          data-testid="tool-eraser"
          onClick={() => setTool('eraser')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            tool === 'eraser' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-700 hover:bg-gray-200'
          }`}
        >
          Eraser
        </button>
        <button
          data-testid="tool-line"
          onClick={() => setTool('line')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            tool === 'line' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-700 hover:bg-gray-200'
          }`}
        >
          Line
        </button>
        <button
          data-testid="tool-rectangle"
          onClick={() => setTool('rectangle')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            tool === 'rectangle' ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-gray-700 hover:bg-gray-200'
          }`}
        >
          Rectangle
        </button>
      </div>

      <div className="w-px h-10 bg-gray-300"></div>

      {/* Settings Group */}
      <div className="flex gap-6 items-center p-2 bg-gray-50 rounded-lg shadow-inner">
        <div className="flex items-center gap-2">
          <label htmlFor="color-picker" className="text-sm font-medium text-gray-600">Color</label>
          <input
            id="color-picker"
            type="color"
            data-testid="color-picker"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-10 h-10 p-1 rounded-md cursor-pointer border-none bg-transparent"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <label htmlFor="brush-size-slider" className="text-sm font-medium text-gray-600">Size ({brushSize}px)</label>
          <input
            id="brush-size-slider"
            type="range"
            min="1"
            max="50"
            data-testid="brush-size-slider"
            value={brushSize}
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-32 cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      <div className="flex-grow"></div>

      {/* Actions Group */}
      <div className="flex gap-2">
        <button
          data-testid="undo-button"
          onClick={onUndo}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors border border-gray-200 shadow-sm"
        >
          Undo
        </button>
        <button
          data-testid="clear-canvas-button"
          onClick={onClear}
          className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-lg transition-colors border border-red-200 shadow-sm"
        >
          Clear
        </button>
        <button
          data-testid="save-storage-button"
          onClick={onSave}
          className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium rounded-lg transition-colors border border-blue-200 shadow-sm"
        >
          Save
        </button>
        <button
          data-testid="export-png-button"
          onClick={onExport}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-colors"
        >
          Export PNG
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
