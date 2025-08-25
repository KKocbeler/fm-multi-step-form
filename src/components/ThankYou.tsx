import './ThankYou.scss';

const message = "Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to email us at support@loremgaming.com."
const ThankYou = () => {
  return (
    <section className='thank-you'>
        <img src="/assets/images/icon-thank-you.svg" alt="Thank you image" />
        <h1>Thank you!</h1>
        <p>{message}</p>
    </section>
  )
}

export default ThankYou