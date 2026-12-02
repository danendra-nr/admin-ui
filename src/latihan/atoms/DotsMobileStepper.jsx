import * as React from "react";
import { useTheme } from "@mui/material/styles";
import MobileStepper from "@mui/material/MobileStepper";
import Button from "@mui/material/Button";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

export default function DotsMobileStepper(props) {
    const theme = useTheme();
    const [activeStep, setActiveStep] = React.useState(0);

    const { data } = props;
    const steps = data.length;

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const nextButtonRef = React.useRef(null);
    const backButtonRef = React.useRef(null);
    const previousActiveStepRef = React.useRef(activeStep);

    // Manage focus when the active step changes.
    React.useEffect(() => {
        const previousActiveStep = previousActiveStepRef.current;
        previousActiveStepRef.current = activeStep;

        if (activeStep === 0 && previousActiveStep === 1) {
            // If the user is going back to the first step, focus the "Next" button.
            nextButtonRef.current.focus();
            return;
        }
        if (activeStep === steps - 1 && previousActiveStep === steps - 2) {
            // If the user is going to the last step, focus the "Back" button.
            backButtonRef.current.focus();
        }
    }, [activeStep]);

    return (
        <>
            <div className="text-center p-2 bg-gray-100">{data[activeStep]}</div>
            <MobileStepper
                variant="dots"
                steps={steps}
                position="static"
                activeStep={activeStep}
                sx={{
                    "& .MuiMobileStepper-dot": {
                        backgroundColor: "darkgray",
                    },
                    "& .MuiMobileStepper-dotActive": {
                        backgroundColor: "#299D91",
                    },
                }}
                slotProps={{
                    progress: {
                        "aria-label": "stepper dotted progress",
                    },
                }}
                nextButton={
                    <Button
                        size="small"
                        onClick={handleNext}
                        disabled={activeStep === data.length - 1}
                        ref={nextButtonRef}
                        sx={{ color: "black" }}
                    >
                        Next
                        {theme.direction === "rtl" ? (
                            <KeyboardArrowLeft />
                        ) : (
                            <KeyboardArrowRight />
                        )}
                    </Button>
                }
                backButton={
                    <Button
                        size="small"
                        onClick={handleBack}
                        disabled={activeStep === 0}
                        ref={backButtonRef}
                        sx={{ color: "black" }}
                    >
                        {theme.direction === "rtl" ? (
                            <KeyboardArrowRight />
                        ) : (
                            <KeyboardArrowLeft />
                        )}
                        Back
                    </Button>
                }
            />
        </>
    );
}
