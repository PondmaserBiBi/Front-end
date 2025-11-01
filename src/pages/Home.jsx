import React from 'react'
import BigLogo from '/img/react-big-logo.png'
import client01 from '/img/clients/01-client-logo.png'
import client02 from '/img/clients/02-client-logo.png'
import client03 from '/img/clients/03-client-logo.png'
import client04 from '/img/clients/04-client-logo.png'
import client05 from '/img/clients/05-client-logo.png'
import client06 from '/img/clients/06-client-logo.png'
import imgeditor from '/img/editor.png'
import iconhome01 from '/img/home/01-home-icon.png'
import iconhome02 from '/img/home/02-home-icon.png'
import iconhome03 from '/img/home/03-home-icon.png'
import iconhome04 from '/img/home/04-home-icon.png'
import iconhome05 from '/img/home/05-home-icon.png'
import iconhome06 from '/img/home/06-home-icon.png'

import CTA from '../components/CTA'

function Home() {
    return (
        <>
            <div className='dark:bg-zinc-800 dark:text-white'>
                <div className='container mx-auto py-10 px-5'>

                    {/* section 1 */}

                    <section className='flex flex-col md:flex-row justify-between'>
                        <div className='md:w-full flex items-center'>
                            <div>
                                <h1 className='text-6xl font-bold'>React</h1>
                                <h3 className='text-4xl my-5'>The library for web and native <br />
                                    user interfaces</h3>
                                <a href="#" className='bg-[#61DAFB] text-black px-6 py-2 rounded-full inline-block mt-3'>Get started</a>
                            </div>
                        </div>

                        <div className='md: w-full flex justify-center'>
                            <img src={BigLogo} alt="banner" />
                        </div>
                    </section>

                    {/* section 2 */}
                    <section className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center justify-center mt-10'>
                        <img src={client01} alt="" />
                        <img src={client02} alt="" />
                        <img src={client03} alt="" />
                        <img src={client04} alt="" />
                        <img src={client05} alt="" />
                        <img src={client06} alt="" />
                    </section>
                </div>

                {/* section 3 */}

                <section className='bg-[#61DAFB] dark:bg-zinc-900 dark:text-white'>
                    <div className='container mx-auto py-10 px-5'>
                        <div className='text-center py-10'>
                            <div>
                                <h3 className='text-4xl font-bold'>Create user interfaces from components</h3>
                                <p className='text-xl my-5'>React lets you build user interfaces out of individual pieces called components. <br />
                                    Create your own React components like Thumbnail, LikeButton, and Video. Then <br />
                                    combine them into entire screens, pages, and apps.</p>
                                <img className='mx-auto' src={imgeditor} alt="" />
                            </div>
                        </div>

                    </div>

                </section>

                {/* section 4  */}
                <section className='container mx-auto py-10 px-5 text-center'>

                    <h3 className='text-3xl font-bold '>Why we should use ReactJS for website or <br />
                        application development</h3>

                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 justify-center mt-10 items-stretch'>
                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>
                            <img className='mx-auto' src={iconhome01} alt="" />

                            <h6 className='my-3 text-xl font-bold'>Component-Based Architecture</h6>
                            <p>ReactJS uses a component-based <br />
                                approach, breaking the UI into reusable <br />
                                components. This makes the code <br />
                                organized, easy to read, and simple to <br />
                                maintain. For example, you can create a <br />
                                Navbar or Button and reuse it across <br />
                                multiple pages.</p>
                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>
                            <img className='mx-auto' src={iconhome02} alt="" />

                            <h6 className='my-3 text-xl font-bold'>Virtual DOMfor High Performance</h6>
                            <p>React utilizes a Virtual DOM, a <br />
                                lightweight copy of the real DOM. When <br />
                                data changes, React calculates only the <br />
                                parts that need updating (diffing) and <br />
                                applies those changes efficiently to the <br />
                                real DOM, resulting in faster rendering <br />
                                compared to direct DOM manipulation.</p>
                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl '>
                            <img className='mx-auto' src={iconhome03} alt="" />

                            <h6 className='my-3 text-xl font-bold'>Flexible State Management</h6>
                            <p>React provides tools like useState and <br />
                                useReducer for managing state at the <br />
                                component level. It also supports <br />
                                Context API or Redux for larger projects, <br />
                                enabling smooth data sharing between <br />
                                components.</p>
                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>
                            <img className='mx-auto' src={iconhome04} alt="" />

                            <h6 className='my-3 text-xl font-bold'>Strong Community and Ecosystem</h6>
                            <p>React has a large developer community <br />
                                and a rich ecosystem of libraries and <br />
                                tools, such as React Router, Material-UI, <br />
                                or Tailwind CSS, which accelerate <br />
                                development. Plus, there’s extensive <br />
                                documentation and online tutorials <br />
                                available.</p>
                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>
                            <img className='mx-auto' src={iconhome05} alt="" />

                            <h6 className='my-3 text-xl font-bold'>SEO-Friendly with <br />
                                Server-Side Rendering (SSR)</h6>
                            <p>React supports Server-Side Rendering <br />
                                (e.g., via Next.js), making it possible to <br />
                                optimize React-based websites for SEO. <br />
                                This helps search engines index content <br />
                                more effectively.</p>
                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>
                            <img className='mx-auto' src={iconhome06} alt="" />

                            <h6 className='my-3 text-xl font-bold'>Popularity and <br />
                                Job Market Opportunities</h6>
                            <p>ReactJS is used by leading companies <br />
                                like Facebook, Netflix, and Airbnb, <br />
                                proving its reliability. Developers skilled <br />
                                in React are in high demand, and many <br />
                                companies choose React for new <br />
                                projects.</p>
                        </div>


                    </div>

                </section>

                {/* section 5 */}

                <section className='bg-[#61DAFB] py-20 dark:bg-zinc-800 dark:text-white'>

                    <div className='container mx-auto py-10 px-5'>

                        <div className='text-center'>
                            <div>
                                <h3 className='text-4xl font-bold '>Use the best from every platform</h3>
                                <p className='my-3 text-xl'>People love web and native apps for different reasons. React lets you build both web apps and <br />
                                    native apps using the same skills. It leans upon each platform’s unique strengths to let your <br />
                                    interfaces feel just right on every platform.</p>
                            </div>
                        </div>
                    </div>

                </section>

                {/* section6 */}
                <CTA />
            </div>



        </>
    )
}

export default Home