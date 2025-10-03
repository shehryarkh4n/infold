import { FileText } from "lucide-react";
import ChatBar from "../components/ChatBar";

type WorkAreaProps = {
    onBackwardButtonClick: () => void;
    onForwardButtonClick: () => void;
};

const WorkArea = ({
    onBackwardButtonClick,
    onForwardButtonClick,
}: WorkAreaProps) => {
    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-3">
                    <FileText className="text-blue-600" />
                    Create Your Fold
                </h1>
                <p className="text-gray-600">
                    Use the built-in tools and the power of Gemini to condense knowledge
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
            <ChatBar />
        </div>
    );
};

export default WorkArea;
