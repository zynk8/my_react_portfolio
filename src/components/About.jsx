import about from '../assets/about.png'
import about_bg from '../assets/bg/about_bg.png'
const About = ({ darkMode }) => {
  return (
    <section
    id="about"
    style={{
        backgroundImage:`url(${about_bg})`
    }}
    className={`min-h-screen bg-cover bg-top lg:bg-center no-repeat flex justify-center items-center px-4 sm:px-6 ${
    darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}
    >
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">

            {/* Text: Heading + Paragraph */}
            <article
            data-aos="fade-right"
            data-aos-delay="200"
            className="order-1 lg:order-1 text-center lg:text-left"
            >
                <header>
                    <h1
                    data-aos="fade-up"
                    data-aos-delay="400"
                    className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 
                    font-bold mb-4 sm:mb-6 text-orange-400 mt-4 sm:bt-6"
                    >
                    About Me
                    </h1>
                </header>
                <p
                    className={`text-sm sm:text-base md:text-base lg:text-base xl:text-base mb-6 
                    sm:mb-8 leading-relaxed bg-gradient-to-r from-orange-900/10 
                    to-orange-900/5 p-4 sm:p-6 rounded-xl sm:rounded-2xl backdrop-blur-sm 
                    ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    I was born on January 21, 1992, in Talugtug, Nueva Ecija, and graduated with my bachelor’s
                    degree in 2016. I’m a proud father of three children, and while not yet married, 
                    family remains at the center of my life. Outside of work, I enjoy watching Netflix, Disney, 
                    and YouTube, as well as playing Mobile Legends and Clash of Clans. 
                    Dancing is a passion of mine because it reflects my commitment to continuous learning and personal growth. 
                    My hobbies include basketball, badminton, playing guitar, and singing. All of which keep me active, creative, and balanced.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start 
                gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8">
                    <div 
                    className="text-center"
                    data-aos="zoom-in"
                    dasta-aos-delay="600">
                        <div 
                        className="text-2xl sm:3xl font-bold text-orange-400">
                            +5
                        </div>
                        <div className={`text-xs sm:text-sm lg:text-base 
                        ${
                            darkMode
                            ? 'text-gray-400'
                            : 'text-gray-600'
                        }`}>
                            Education
                        </div>

                    </div>
                    <div 
                    className="text-center"
                    data-aos="zoom-in"
                    dasta-aos-delay="600">
                        <div 
                        className="text-2xl sm:3xl font-bold text-orange-400">
                            +7
                        </div>
                        <div className={`text-xs sm:text-sm lg:text-base 
                        ${
                            darkMode
                            ? 'text-gray-400'
                            : 'text-gray-600'
                        }`}>
                            Years of Experience
                        </div>

                    </div>
                    <div 
                    className="text-center"
                    data-aos="zoom-in"
                    dasta-aos-delay="600">
                        <div 
                        className="text-2xl sm:3xl font-bold text-orange-400">
                            +15
                        </div>
                        <div className={`text-xs sm:text-sm lg:text-base 
                        ${
                            darkMode
                            ? 'text-gray-400'
                            : 'text-gray-600'
                        }`}>
                            Project Completed
                        </div>

                    </div>

                  
                    <button className={`w-full sm:w-auto border-orange-500 border-2
                    inline-flex items-center justify-center
                    py-2 px-4 sm:px-6 hover:shadow-[0_0_10px_rgb(225,165,0,0.7)] 
                    rounded-full text-base sm:text-lg font-semibold transition-all 
                    duration-300 transform 
                    ${
                        darkMode
                        ? 'text-white bg-orange-500/10'
                        : 'text-gray-800 bg-white/90'
                    }`}
                    data-aos="fade-up"
                    data-aos-delay="800">
                        Learn More
                    </button>
                   

                </div>

            </article>

            {/* Image */}
            <figure
            data-aos="fade-left"
            data-aos-delay="500"
            className="order-2 lg:order-2 flex justify-center lg:justify-end relative"
            >
            <div className="relative w-75 h-75 lg:w-96 lg:h-96">
                {/* Background gradient */}
                <div
                className="absolute -inset-4 lg:-inset-20 bg-gradient-to-l from-[#f97316] via-[#fb923c] to-[#f59e0b] rotate-12 star-shape z-0"
                data-aos="zoom-in"
                data-aos-delay="600"
                ></div>

                {/* Image */}
                <img
                src={about}
                alt="about_image"
                className="absolute inset-0 w-full h-full object-cover z-10 transition-all duration-300"
                data-aos="zoom-in"
                data-aos-delay="700"
                />
            </div>
            </figure>


        </div>
    </section>
  )
}

export default About
