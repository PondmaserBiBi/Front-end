import React from 'react'
import about01 from '/img/about/01-about-icon.png'
import about02 from '/img/about/02-about-icon.png'
import about03 from '/img/about/03-about-icon.png'
import about04 from '/img/about/04-about-icon.png'
import about05 from '/img/about/05-about-icon.png'
import about06 from '/img/about/06-about-icon.png'
import install from '/img/react-install-command.png'
import CTA from '../components/CTA'
function About() {
    return (
        <>
            <div className=' dark:bg-zinc-800 dark:text-white'>
                 {/* section 1 */}
                <section className='container mx-auto text-center my-10 py-20'>
                    <h3 className='text-5xl font-bold'>About React</h3>
                    <h5 className='text-xl mt-3'>The library for web and native <br />
                        user interfaces</h5>
                </section>

                {/* section 2 */}
                <section className='bg-[#61DAFB]  dark:bg-zinc-900 dark:text-white'>

                    <div className='container mx-auto text-center my-10 py-20'>
                        <h4 className='text-4xl font-bold'>What is ReactJS?</h4>
                        <p className='my-5 text-xl'>ReactJS (commonly referred to as React) is an open-source JavaScript library developed by Facebook in <br />
                            2013. It’s designed for building user interfaces (UI), particularly for single-page applications (SPAs) where <br />
                            fast and interactive experiences are essential. Unlike a full framework, React focuses solely on the "view" <br />
                            layer of an application, giving developers flexibility to pair it with other tools or libraries.</p>
                    </div>
                </section>

                {/* section 3 */}

                <section className=' container mx-auto text-center'>
                    <h4 className='text-4xl font-bold'>Purpose of ReactJS</h4>
                    <p className='my-5 text-xl'>React was created to simplify the process of building dynamic and reusable UI components. Its primary <br />
                        goal is to make it easier to manage complex interfaces by breaking them into smaller, self-contained <br />
                        pieces (components) that can update efficiently when data changes. It’s widely used for web <br />
                        development and can also power mobile apps via React Native.</p>
                </section>

                {/* section 4 */}

                <section className='text-center my-15'>
                    <h4 className='text-4xl font-bold'>Key Features of ReactJS</h4>

                    <div className='container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 justify-center mt-10 items-stretch'>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about01} alt="" />
                            <h6 className='text-xl font-bold'>Component-Based Design</h6>
                            <p className='my-3'>React allows developers to create <br />
                                reusable UI components (e.g., buttons, <br />
                                forms, or navigation bars) that can be <br />
                                combined to build complex interfaces. <br />
                                This modular approach improves code <br />
                                organization and scalability.</p>

                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about02} alt="" />
                            <h6 className='text-xl font-bold'>Virtual DOM</h6>
                            <p className='my-3'>React uses a Virtual DOM to optimize <br />
                                performance. Instead of updating the <br />
                                entire webpage when something <br />
                                changes, it compares the Virtual DOM <br />
                                with the real DOM and updates only <br />
                                the necessary parts, making apps <br />
                                faster and more efficient.</p>

                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about03} alt="" />
                            <h6 className='text-xl font-bold'>Component-Based Design</h6>
                            <p className='my-3'>React allows developers to create <br />
                                reusable UI components (e.g., buttons, <br />
                                forms, or navigation bars) that can be <br />
                                combined to build complex interfaces. <br />
                                This modular approach improves code <br />
                                organization and scalability.</p>

                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about04} alt="" />
                            <h6 className='text-xl font-bold'>Unidirectional Data Flow</h6>
                            <p className='my-3'>Data in React flows in one direction <br />
                                (from parent to child components), <br />
                                making it predictable and easier to <br />
                                debug compared to two-way data <br />
                                binding.</p>

                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about05} alt="" />
                            <h6 className='text-xl font-bold'>State and Props</h6>
                            <p className='my-3'>State: Manages dynamic data within a <br />
                                component. Props: Passes data from <br />
                                one component to another, keeping <br />
                                components reusable and <br />
                                independent.</p>

                        </div>

                        <div className='border-4 p-5 border-[#61DAFB] rounded-3xl'>

                            <img className='mx-auto' src={about06} alt="" />
                            <h6 className='text-xl font-bold'>Rich Ecosystem</h6>
                            <p className='my-3'>React integrates seamlessly with tools <br />
                                like Redux (for state management), <br />
                                React Router (for navigation), and frameworks like Next.js (for server-side <br />
                                rendering), enhancing its capabilities.</p>

                        </div>
                    </div>
                </section>

                {/* section 5 */}
                <section className='text-center bg-[#61DAFB] py-10  dark:bg-zinc-900 dark:text-white'>
                    <h3 className='text-4xl font-bold'>Getting Started</h3>
                    <p className='my-5 text-xl'>To start with React, you need Node.js installed. <br />
                        Then, create a new project using this command.</p>
                    
                    <img className='mx-auto' src={install} alt="" />
                </section>

                <CTA/>
            </div>

        </>
    )
}

export default About