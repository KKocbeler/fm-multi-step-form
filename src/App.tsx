import { useState } from "react";
import "./App.scss";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThird from "./components/StepThird";
import StepForth from "./components/StepForth";
import ThankYou from "./components/ThankYou";

export interface UserType {
    name: string;
    email: string;
    phone: string;
    plan: {
        name: string
        price: number | null
        billingType: "Monthly" | "Yearly"
    };
    paymentType: string;
    ons: {
        name: string;
        desc: string;
        cost: number;
        isActive: boolean;
    }[];
}
const steps = [
    {step: 1, label: "step 1", name: "your info"},
    {step: 2, label: "step 2", name: "select plan"},
    {step: 3, label: "step 3", name: "add-ons"},
    {step: 4, label: "step 4", name: "summary"},
]
const App = () => {
    const [user, setUser] = useState<UserType>({
        name: "",
        email: "",
        phone: "",
        plan: {
            name: "",
            price: null,
            billingType: "Monthly"
        },
        paymentType: "",
        ons: [
            {name: "online service", desc:  "Access to multiplayer games", cost: 1, isActive: false},
            {name: "larger storage", desc:  "Extra 1TB of cloud save", cost: 2, isActive: false},
            {name: "customizable profile", desc:  "Custom theme on your profile", cost: 2, isActive: false},
        ]
    })
    const [currentStep, setCurrentStep] = useState(1);
    const [isConfirmed, setIsConfirmed] = useState(false)
    const [errMsg, setErrMsg] = useState<string | null>(null)
    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
    console.log(user)
    const ckeckInput = () => {
        if(!user.name || !user.email || !user.phone) {
            setErrMsg("This field is required")
        } else {
            nextStep()
            setErrMsg(null)
        }
    }
    const checkPlan = () => {
        if(user.plan.name === "") {
            setErrMsg("You have to chose a plan first.")
            setTimeout(() => {
                setErrMsg(null)
            }, 1500);
        } else {
            nextStep()
            setErrMsg(null)
        }
    }
    const renderStep = () => {
        if(currentStep === 4) {
            if(isConfirmed) {
                return <ThankYou />
            }
            return <StepForth user={user} setCurrentStep={setCurrentStep}/>
        }
        switch (currentStep) {
            case 1:
                return <StepOne user={user} setUser={setUser} errMsg={errMsg} />;
            case 2:
                return <StepTwo setUser={setUser} user={user} errMsg={errMsg}/>;
            case 3: 
                return <StepThird user={user} setUser={setUser}/>;
            default:
            return null;
        }
    };
  return (
    <div className="app">
        <aside>
                <ul>
                    {
                        steps.map(step => (
                            <li>
                                <div className={`step ${currentStep === step.step ? "active" : ""}`}>{step.step}</div>
                                <div>
                                    <div className="step-label">{step.label.toUpperCase()}</div>
                                    <div className="step-name">{step.name.toUpperCase()}</div>
                                </div>
                            </li>
                        ))
                    }
                </ul>
        </aside>
        <main>
                {
                    renderStep()
                }
                <div className={`buttons ${isConfirmed && "hide"}`}>
                    {
                        currentStep > 1 && (
                            <button className="prev-button" type="button" onClick={prevStep}>Go Back</button>
                        )
                    }
                    <button
                    className="next-button"
                    type="button"
                    onClick={() => {
                        if (currentStep === 1) ckeckInput();
                        else if (currentStep === 2) checkPlan();
                        else if (currentStep === 4) setIsConfirmed(true); // Confirm'e basınca değiştir
                        else nextStep();
                    }}
                    >
                    {currentStep === 4 ? "Confirm" : "Next Step"}
                    </button>
                </div>
        </main>
    </div>
  )
}

export default App