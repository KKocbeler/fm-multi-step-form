import "./StepOne.scss";
import type { UserType } from "../App";
import type React from "react";

interface PropsType {
    user: UserType
    setUser: React.Dispatch<React.SetStateAction<UserType>>
    errMsg: string | null
}
const StepOne = ({user, setUser, errMsg}: PropsType) => {
    const handleChanging = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUser(prev => (
            {...prev, [e.target.name]: e.target.value}
        ))        
    }
  return (
    <>
        <h1>Personal info</h1>
        <p className="note">Please provide your name, email address, and phone number.</p>
        <form action="">
            <div className="input-box">
                <div>
                    <label htmlFor="name">Name</label>
                    {
                        (errMsg && !user.name) && <p>{errMsg}</p>
                    }
                </div>
                <input className={(errMsg && !user.name) ? "alert" : ""} type="text" id="name" name="name" value={user.name} onChange={handleChanging} placeholder="Enter your name"/>
            </div>
            <div className="input-box">
                <div>
                    <label htmlFor="email">Email Address</label>
                    {
                        (errMsg && !user.email) && <p>{errMsg}</p>
                    }
                </div>
                <input className={(errMsg && !user.email) ? "alert" : ""} type="email" id="email" name="email" value={user.email} onChange={handleChanging} placeholder="Enter your email"/>
            </div>
            <div className="input-box">
                <div>
                    <label htmlFor="phone">Phone Number</label>
                    {
                        (errMsg && !user.phone) && <p>{errMsg}</p>
                    }
                </div>
                <input className={(errMsg && !user.phone) ? "alert" : ""} type="text" id="phone" name="phone" value={user.phone} onChange={handleChanging} placeholder="e.g +1 234 567 890"/>
            </div>
        </form>
    </>
  )
}

export default StepOne