
type Props = {
  onForwardButtonClick: () => void;
  onBackwardButtonClick: () => void;
};

const PlaceHolderEditor = ({
  onForwardButtonClick,
  onBackwardButtonClick,
}: Props) => {

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">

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
    </div>
  );
};

export default PlaceHolderEditor;
