import { type SetStateAction } from "react";
import "./StepTwo.scss";
import type { UserType } from "../App";

interface PropsType {
    user: UserType
    setUser: React.Dispatch<SetStateAction<UserType>>
    errMsg: string | null
}

const plans = [
    {name: "Arcane", image:"/assets/images/icon-arcade.svg", price: 9},
    {name: "Advanced", image:"/assets/images/icon-advanced.svg", price: 12},
    {name: "Pro", image:"/assets/images/icon-pro.svg", price: 15}
]

const StepTwo = ({setUser, user, errMsg}: PropsType) => {

    const handlePlanChose = (plan: {name: string, price: number}) => {
        setUser(prev => (
            {
                ...prev,
                plan: {
                    name: plan.name,
                    price: user.plan.billingType === "Monthly" ? plan.price : plan.price * 12,
                    billingType: user.plan.billingType
                }
            }
        ))
    }

    const toggleBilling = () => {
        const newType = user.plan.billingType === "Monthly" ? "Yearly" : "Monthly";

        setUser(prev => ({
            ...prev,
            plan: {
                ...prev.plan,
                billingType: newType,
                price: newType === "Monthly"
                    ? plans.find(p => p.name === prev.plan.name)?.price ?? 0
                    : (plans.find(p => p.name === prev.plan.name)?.price ?? 0) * 12
            }
        }))
    }

  return (
    <section>
        <h1>Select your plan</h1>
        <p>You have the option of monthly or yearly billing</p>
        <ul className="plans">
            {
                plans.map(plan => (
                    <li className={`plan ${plan.name === user.plan.name ? "active" : ""}`} key={plan.name} onClick={() => handlePlanChose(plan)}>
                        <img src={plan.image} alt={plan.name} loading="lazy"/>
                        <div className="plan-body">
                            <h2>{plan.name}</h2>
                            <div>
                                <span>${user.plan.billingType === "Monthly" ? `${plan.price}/mo` : `${plan.price * 10}/yr`}</span>
                            </div>
                            {
                                user.plan.billingType === "Yearly" && (
                                    <p>2 months free</p>
                                )
                            }
                        </div>
                    </li>
                ))
            }
        </ul>
        <div className="plan-time">
            <span className={`name ${user.plan.billingType === "Monthly" ? "active" : ""}`}>Monthly</span>
            <div className="plan-changer" onClick={toggleBilling}>
                <div className={`dot ${user.plan.billingType === "Monthly" ? "" : "right"}`}></div>
            </div>
            <span className={`name ${user.plan.billingType === "Yearly" ? "active" : ""}`}>Yearly</span>
        </div>
        {
            errMsg && (
                <div className="plan-err">
                    {errMsg}
                </div>
            )
        }

    </section>
  )
}

export default StepTwo