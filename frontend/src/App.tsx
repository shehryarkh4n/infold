import { useState } from "react";
import DocumentSizePicker from "./screens/DocumentSizePicker";
import { MAX_SCREENS } from "./constants/screens";
import WorkArea from "./screens/WorkArea";
import PlaceHolderEditor from "./screens/PlaceHolderEditor";

function App() {
    const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(0);

    const handleForwardButtonClick = () => {
        if (currentScreenIndex == MAX_SCREENS - 1) return;
        setCurrentScreenIndex((prev) => prev + 1);
    };

    const handleBackwardButtonClick = () => {
        if (currentScreenIndex == 0) return;
        setCurrentScreenIndex((prev) => prev - 1);
    };

    const displayScreen = () => {
        let chosenScreen;
        switch (currentScreenIndex) {
            case 0:
                chosenScreen = (
                    <DocumentSizePicker
                        onBackwardButtonClick={handleBackwardButtonClick}
                        onForwardButtonClick={handleForwardButtonClick}
                    />
                );
                break;
            case 1:
                chosenScreen = (
                    <WorkArea
                        onBackwardButtonClick={handleBackwardButtonClick}
                        onForwardButtonClick={handleForwardButtonClick}
                    />
                );
                break;
            case 2:
                chosenScreen = (
                    <PlaceHolderEditor
                        onBackwardButtonClick={handleBackwardButtonClick}
                        onForwardButtonClick={handleForwardButtonClick}
                    />
                );
                break;
            default:
                break;
        }
        return chosenScreen;
    };

    return (
        <div>
            {/* <DocumentSizePicker onBackwardButtonClick={handleBackwardButtonClick} onForwardButtonClick={handleForwardButtonClick}/> */}
            {displayScreen()}
        </div>
    );
}

export default App;
