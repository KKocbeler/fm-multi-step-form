import type React from "react";
import type { UserType } from "../App";
import "./StepForth.scss";

interface PropsType {
    user: UserType;
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>
}
const StepForth = ({user, setCurrentStep}:PropsType) => {
   const chosenOns = user.ons.filter(on => on.isActive)
   const isMonthly = user.plan.billingType === "Monthly"
   const onsPrice = chosenOns.reduce((acc, i) => (isMonthly ? i.cost : i.cost * 10) + acc, 0);
   const totalPrice = onsPrice + (isMonthly ? user.plan.price! : user.plan.price! * 10)
  return (
    <section className="forth">
        <h1>Finishing Up</h1>
        <p>Double-check everything looks OK before confirming.</p>
        <div className="body">
            <div className="plan">
                <div className="plan__name">
                    <div className="left">
                        <h2>{user.plan.name} ({user.plan.billingType})</h2>
                        <button type="button" aria-label="Change plan" onClick={() => setCurrentStep(2)}>Change</button>
                    </div>
                    <span>${isMonthly ? `${user.plan.price!}/mo`: `${user.plan.price! * 10}/yr`}</span>
                </div>
                <ul>
                    {
                        chosenOns.map(item =>
                            <li>
                                <p>{item.name}</p>
                                <span>+${isMonthly ? `${item.cost}/mo` : `${item.cost * 10}/yr`}</span>
                            </li>
                        )
                    }
                </ul>
            </div>
            <div className="total">
                <p>Total (per {isMonthly ? "month" : "year"})</p>
                <span>${totalPrice}/{isMonthly ? "mo" : "yr"}</span>
            </div>
        </div>
    </section>
  )
}

export default StepForth    