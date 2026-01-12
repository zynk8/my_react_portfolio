import contactImg from '../assets/goku.png'

const Contact = ({darkMode}) => {
    const fieldStyle={
        backgroundColor: darkMode ? '#374151' : '#faede3',
        borderColor: darkMode ? '#4b5563' : '#d1d5db',
        color: darkMode ? 'white' : '#1f2937'
    };
    const fieldClasses = `
    w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base
    focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all
    mb-3 sm:mb-4 md:mb-6
    `;
    return (
        <section
        id="contact"
        style={{
        background: darkMode
        ? '#111827'
        : '#f9fafb'
        }}
        className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-10 lg:mb-12"
                data-aos="fade-up"
                data-aos-delay="400">
                    <h2
                    className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3"
                    style={{
                        color: darkMode
                        ? 'white'
                        : '#1f2937'
                    }}>
                        Get in 
                        <span
                        style={{
                            background: 'linear-gradient(to right, #f97316, #f5930b)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent'
                        }}> 
                        Touch
                        </span>
                    </h2>

                    <p 
                    className="text-base sm:text-lg md:text-xl"
                    style={{
                        color: darkMode
                        ? '#d1d5db'
                        : '#6b7280'
                    }}>
                        Let's talk about what you need on your project.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
                    <div className="flex flex-col lg:flex-row justify-center order-2"
                    data-aos="fade-right"
                    data-aos-delay="500" >
                        <img 
                        src={contactImg}
                        alt="contact_image"
                        className="w-full justify-center sm:max-w-sm lg:max-w-md h-auto order-2 mt-6 lg:mt-0
                        object-contain" 
                        />
                        
                    </div>
                    <form 
                        style={{
                            background:darkMode
                            ? 'linear-gradient(to right #1f2937, #111827)'
                            : 'linear-gradient(to right #ffffff, #f9fafb)',
                            borderColor:darkMode
                            ? '#374151'
                            : '#e5e7eb'
                        }}
                        className="rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 border shadow-lg
                        order-1 lg:order-2"
                        data-aos="fade-left"
                        data-aos-delay="300">
                            <div className="grid grid-col-1 sm:grid-col-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                                <input type="text" placeholder="First Name" style={fieldStyle} className={fieldClasses} required />
                            
                                {/*LastName*/}
                                <input type="text" placeholder="Last Name" style={fieldStyle} className={fieldClasses} required />
                                
                                {/*Email*/}
                                <input type="email" placeholder="Email Address" style={fieldStyle} className={fieldClasses} required />
                  
                                {/*Telephone*/}
                                <input type="tel" placeholder="Phone Number" style={fieldStyle} className={fieldClasses} required />
                          
                                {/*Message*/}
                                <textarea
                                row="4"
                                placeholder="Your Message"
                                style={fieldStyle}
                                className={`${fieldClasses} h-24`} 
                                required>
                                </textarea>
                                {/*Button */}
                                <button
                                type="submit"
                                style={{
                                    background: 'linear-gradient(to right, #f97316, #f5930b)',
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}
                                className="w-full py-2 sm-py-3 font-semibold rounded-full 
                                hover:shadow-lg 
                                hover:shadow-orange-500/25
                                hover:scale-[1.02] transition-all">
                                    Send Message
                                </button>
                            </div>

                        </form>

                </div>
            </div>

        </section>   
    )
}

export default Contact