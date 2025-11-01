import React from 'react'
import CTAlogo from '/img/react-cta-logo.png'

function CTA() {
    return (
        <section>
            <div className='text-center my-10 py-10'>

                <img className='mx-auto' src={CTAlogo} alt="" />
                <h3 className='text-4xl font-bold'>Welcome to the React community</h3>
                <p className='my-5 text-xl'>You’re not alone. Two million developers from all over the world visit <br />
                 the React docs every month. React is something that people and <br />
                 teams can agree on.
                </p>
                <a href="#" className='bg-[#61DAFB] text-black px-6 py-2 rounded-full inline-block mt-3'>Get started</a>

            </div>
        </section>
    )
}

export default CTA