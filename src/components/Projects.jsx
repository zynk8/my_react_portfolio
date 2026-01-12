import beecruit from '../assets/projects/beecruit.png'
import stxla from '../assets/projects/stxla.png'
import avatarpack from '../assets/projects/avatarpack.png'
import clearvision from '../assets/projects/clearvision.png'
import rictedkennels from '../assets/projects/rictedkennels.png'
import myportfolio from '../assets/projects/myportfolio.png'

const Projects = ({darkMode}) => {
    const projects = [
        {
            id:1,
            name:myportfolio,
            title: 'My Portfolio',
            description:'Contains all my projects,skills,resume or any informations about myself.',
            link:'/',
            tags:['html','css','js','ReactJs','TailwindCss','Framer Motion','AOS(Animate On Scroll)', 'React Icons']
        },
        {
            id:2,
            name:beecruit,
            title: 'Beecruit PTY LTD',
            description:'Bridging the Gap Between Talent and Opportunity',
            link:'https://beecruit.com.sg/',
            tags:['html','css','js','JQuery','Ajax','Vincere API(Vincere CRM)','Wordpress','(CPT UI(with taxonomies)','ACF(Advance Customer Field)','Contact Form7','Google Maps)']
        },
        {
            id:3,
            name:stxla,
            title: 'STX LA',
            description:'Industry leading architecture firms',
            link:'https://www.stxla.com/',
            tags:['html','css','js','JQuery','Wordpress','(CPT UI(with taxonomies)','ACF(Advance Customer Field)','Contact Form7','Google Maps)']
        },
        {
            id:4,
            name:avatarpack,
            title: 'Avatar Pack',
            description:'Your Cargo we Protect',
            link:'https://avatarpack.com/',
            tags:['html','css','js','JQuery','Wordpress','(CPT UI(with taxonomies)','ACF(Advance Customer Field)','Contact Form7','Google Maps)']
        },
        {
            id:5,
            name:clearvision,
            title: 'Clear Vision',
            description:'Eye clinic and Lasik Center',
            link:'https://clearvision.com.sg/',
            tags:['html','css','js','JQuery','Drupal 9']
        },
        {
            id:6,
            name:rictedkennels,
            title: 'Ricted Kennels',
            description:'One of the leading pet movers in Singapore and Thailand',
            link:'https://rictedkennels.com/',
            tags:['html','css','js','JQuery','Wordpress','(CPT UI(with taxonomies)','ACF(Advance Customer Field)','Contact Form7','Google Maps)']
        },
        
    ]

    return (
        <section 
        id="projects"
        style={{
            backgroundColor: darkMode
            ? '#111827'
            : '#f9fafb'
        }}
        className="relative py-24">
            <div className="container mx-auto px-4">
                <div className="text-center sm:text-4xl font-bold mb-3"
                style={{
                    color: darkMode
                    ? '#white'
                    : '#1f2937'
                }}>
                    <h2
                    className='sm:text-4xl text-3xl font-bold title-font mb-4'
                    style={{
                        color: darkMode ? 'white' : '#1f2937'
                    }}
                    >
                        My &nbsp;
                        <span 
                        style={{ 
                        background: 'linear-gradient(to right, #f97316, #f59e0b)',
                        WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }} >
                             Projects 
                        </span> 
                    </h2>
                    <p 
                    className="text-lg max-w-2xl mx-auto leading-relaxed"
                    style={{
                        color: darkMode ? '#d1d5db' : '#4b5563'
                    }}>
                        This is a text context of projects please disregard for the mean time and will update this soon.
                    </p>
                </div>
                <div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 mt-4">
                    {projects.map((project,index) => (
                        <div 
                        key={project.id}
                        className="group rounded-xl border hover:border-orange-500/50 transition-all duration-300"
                        data-aos="fade-up"
                        data-aos-delay={index * 100}>
                            <div className="overflow-hidden rounded-t-xl">
                                <img 
                                src={project.name}
                                alt={project.title}
                                className="w-auto h-auto group-hover:scale-105 transition-transform duration-500"/>
                            </div>
                            <div className="p-4">
                                <h3 
                                className="text-lg font-bold mb-2"
                                style={{
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}>
                                    {project.title}
                                </h3>
                                <p
                                className='text-sm mb-4'>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {
                                        project.tags.map((tag,idx) => (
                                            <span 
                                            key={idx}
                                            style={{
                                                backgroundColor: darkMode
                                                ? '#374151'
                                                : '#f3f4f6',
                                                color:darkMode
                                                ? '#d1d5db'
                                                : '#4b5563'
                                            }}
                                            className="px-2 py-1 text-xs rounded-full">
                                                {tag}

                                            </span>
                                        ))
                                    }
                                </div>
                                
                            </div>
                            <div className="flex gap-2 mt-6">
                                <a 
                                href={project.link}
                                className={`flex-1 flex items-center justify-center gap-1.5 px-3
                                py-3 m-4 text-sm rounded-full hover:opacity-90 transition-colors ${
                                    darkMode
                                    ? 'text-white bg-orange-500 hover:scale-101 transition-transform duration-500'
                                    : 'text-gray-800 border border-orange-500/50 hover:bg-orange-500 hover:text-white hover:scale-101 transition-transform duration-500 '
                                }`}
                                data-aos="zoom-in"
                                data-aos-delay="300">
                                    View Site
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

        </section>
    )
}

export default Projects