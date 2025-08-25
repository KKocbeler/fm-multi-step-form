import type { UserType } from '../App';
import './StepThird.scss';

interface PropsType {
    user: UserType
    setUser: React.Dispatch<React.SetStateAction<UserType>>
}

const StepThird = ({user, setUser}: PropsType) => {

    const handleCkecked = (name: string) => {
        setUser (prev => ({
            ...prev,
            ons: prev.ons.map(on =>
                on.name === name
                    ? {...on, isActive: !on.isActive}
                    : on
            )
        }))
    }
  return (
    <section className='third'>
        <h1>Pick add-ons</h1>
        <p>Add-ons help enhance your  gaming experience.</p>
        <ul>
            {
                user.ons.map(item => (
                    <li>
                        <div className='left'>
                            <label className="custom-checkbox" >
                                <input type="checkbox" checked={item.isActive} onClick={() => handleCkecked(item.name)} readOnly/>
                                <span className='checkbox'>
                                    <img src="/assets/images/icon-checkmark.svg" alt="Checkmark" loading='lazy'/>
                                </span>
                            </label>
                            <div className='content'>
                                <h2>{item.name}</h2>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                        <div className='right'>
                            +${user.plan.billingType === "Monthly" ? `${item.cost}/mo` : `${item.cost * 10}/yr`}
                        </div>
                    </li>
                ))
            }
        </ul>

    </section>
  )
}

export default StepThird