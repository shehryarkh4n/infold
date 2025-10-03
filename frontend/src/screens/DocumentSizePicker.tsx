import { useState } from "react";
import { FileText, Maximize2 } from "lucide-react";
import { PAPER_SIZES } from "../constants/paperSizes";
import { type Paper } from "../types/paper";

type Props = {
  onForwardButtonClick: () => void;
  onBackwardButtonClick: () => void;
};

const DocumentSizePicker = ({
  onForwardButtonClick,
  onBackwardButtonClick,
}: Props) => {
  const [selectedSize, setSelectedSize] = useState<string>("A4");
  const [orientation, setOrientation] = useState("portrait");
  const [scale, setScale] = useState(0.3);

  const currentSize: Paper = PAPER_SIZES[selectedSize];

  // Calculate display dimensions based on orientation and scale
  const getDisplayDimensions = () => {
    const baseWidth = 400; // Base width for scaling
    let displayWidth, displayHeight;

    if (orientation === "portrait") {
      displayWidth = baseWidth * scale;
      displayHeight = displayWidth / currentSize.ratio;
    } else {
      displayHeight = baseWidth * scale;
      displayWidth = displayHeight / currentSize.ratio;
    }

    return { width: displayWidth, height: displayHeight };
  };

  const { width, height } = getDisplayDimensions();

  const paperSizeOptions = Object.keys(PAPER_SIZES);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-3">
          <FileText className="text-blue-600" />
          Pick Your Document
        </h1>
        <p className="text-gray-600">
          Select a paper size and orientation for your document
        </p>

        <div className="flex justify-between items-center mt-4">
          <button
            onClick={onBackwardButtonClick}
            className="bg-gray-400 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-full"
          >
            Back
          </button>

          <button
            onClick={onForwardButtonClick}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          >
            Next
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Paper Size Selector */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
              Paper Size
            </label>
            <select
              value={selectedSize}
              onChange={(e: any) => setSelectedSize(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {paperSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {PAPER_SIZES[size].name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500">{currentSize.description}</p>
          </div>

          {/* Orientation Selector */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
              Orientation
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setOrientation("portrait")}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  orientation === "portrait"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="w-6 h-8 border-2 border-current rounded"></div>
                  <span className="text-xs font-medium">Portrait</span>
                </div>
              </button>
              <button
                onClick={() => setOrientation("landscape")}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  orientation === "landscape"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-6 border-2 border-current rounded"></div>
                  <span className="text-xs font-medium">Landscape</span>
                </div>
              </button>
            </div>
          </div>

          {/* Scale Slider */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
              Preview Scale: {Math.round(scale * 100)}%
            </label>
            <input
              type="range"
              min="0.1"
              max="0.8"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>10%</span>
              <span>80%</span>
            </div>
          </div>
        </div>

        {/* Size Information */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">Dimensions:</span>
              <div className="text-gray-800">
                {orientation === "portrait"
                  ? `${currentSize.width} × ${currentSize.height} mm`
                  : `${currentSize.height} × ${currentSize.width} mm`}
              </div>
            </div>
            <div>
              <span className="font-medium text-gray-600">Aspect Ratio:</span>
              <div className="text-gray-800">
                {orientation === "portrait"
                  ? `${currentSize.ratio.toFixed(3)}:1`
                  : `${(1 / currentSize.ratio).toFixed(3)}:1`}
              </div>
            </div>
            <div>
              <span className="font-medium text-gray-600">Display Size:</span>
              <div className="text-gray-800">
                {Math.round(width)} × {Math.round(height)} px
              </div>
            </div>
            <div>
              <span className="font-medium text-gray-600">Paper Type:</span>
              <div className="text-gray-800">{selectedSize}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Document Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            Document Preview
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Maximize2 size={16} />
            <span>Scale: {Math.round(scale * 100)}%</span>
          </div>
        </div>

        {/* Preview Container */}
        <div className="flex justify-center p-8 bg-gray-100 rounded-lg">
          <div
            className="bg-white shadow-lg border border-gray-300 relative overflow-hidden"
            style={{
              width: `${width}px`,
              height: `${height}px`,
              transition: "all 0.3s ease",
            }}
          >
            {/* Paper content area */}
            <div className="w-full h-full p-6 flex flex-col">
              {/* Header */}
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h3 className="text-lg font-bold text-gray-800">
                  Document Title
                </h3>
                <p className="text-sm text-gray-600">
                  {currentSize.name} • {orientation}
                </p>
              </div>

              {/* Sample content */}
              <div className="flex-1 space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>

                <div className="mt-8 p-4 bg-blue-50 rounded border border-blue-200">
                  <div className="h-3 bg-blue-200 rounded mb-2"></div>
                  <div className="h-3 bg-blue-200 rounded w-2/3"></div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-auto pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 text-center">
                  Page 1 of 1
                </div>
              </div>
            </div>

            {/* Corner indicators */}
            <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-gray-400"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-gray-400"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-gray-400"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-gray-400"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentSizePicker;
