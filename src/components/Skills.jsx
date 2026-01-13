import html from '../assets/tech_icons/html.png'
import css from '../assets/tech_icons/css.png'
import js from '../assets/tech_icons/js.png'
import php from '../assets/tech_icons/php.png'
import python from '../assets/tech_icons/python.png'
import laravel from '../assets/tech_icons/laravel.png'
import wordpress from '../assets/tech_icons/wordpress.png'
import node from '../assets/tech_icons/node.png'
import express from '../assets/tech_icons/express.png'
import vue from '../assets/tech_icons/vue.png'
import react from '../assets/tech_icons/react.png'
import angular from '../assets/tech_icons/angular.png'
import tailwind from '../assets/tech_icons/tailwind.png'
import bootstrap from '../assets/tech_icons/bootstrap.png'

const Skills = ({ darkMode }) => {
    // color: 'from-teal-500 to-cyan-500'
    // color: 'from-cyan-500 to-blue-500'
    // color: 'from-red-500 to-orange-500'

    const skills = [
        {name: 'HTML5', icon: html, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'CSS', icon: css, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'Javascript', icon: js, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'PHP', icon: php, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'PHP', icon: php, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'Python', icon: python, level: 70, 
        color: 'from-yellow-300 to-yellow-500'},
    ]

    const frontends = [
        {name: 'React Js', icon: react, level: 80, 
        color: 'from-cyan-500 to-blue-500'},
        {name: 'Vue Js', icon: vue, level: 70, 
        color: 'from-yellow-300 to-yellow-500'},
        {name: 'Angular Js', icon: angular, level: 60, 
        color: 'from-red-300 to-orange-500'},
        
    ];

    const backends = [
        {name: 'Laravel', icon: laravel, level: 80, 
        color: 'from-cyan-500 to-blue-500'},
        {name: 'Wordpress', icon: wordpress, level: 80, 
        color: 'from-cyan-500 to-blue-500'},
        {name: 'Node Js', icon: node, level: 75, 
        color: 'from-yellow-300 to-yellow-500'},
        {name: 'Express Js', icon: express, level: 75, 
        color: 'from-yellow-300 to-yellow-500'},
        
    ];

    const cssfw = [
        {name: 'Bootstrap', icon: bootstrap, level: 90, 
        color: 'from-teal-500 to-cyan-500'},
        {name: 'Tailwind CSS', icon: tailwind, level: 85, 
        color: 'from-cyan-500 to-blue-500'},

    ]
      
  return (
    <section
    id="skills"
    style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb"
    }}
    className='py-14 relative overflow-hidden'
    >
    <div className='py-14 relative overflow-hidden'>
        <div className='container px-5 py-14 mx-auto'>
            <div className='text-center mb-20' data-aos='fade-up'>
                <h1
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
                        Skills 
                    </span> 
                </h1>
                <p 
                className="text-base max-w-6xl mx-auto leading-relaxed"
                style={{
                    color: darkMode ? '#d1d5db' : '#4b5563'
                }}>
                    I’m a Software and Web Developer skilled in Laravel, modern PHP stacks, and frontend frameworks like React, Tailwind, ShadCN, and DaisyUI, with added creativity as a Graphic Artist and Web Designer. I also know the basics of C#, Python, and Django, and have deployed a MERN stack API with JWT authentication to production, showing adaptability across multiple technologies.
                </p>
            </div>
            {/*Mandated Skills*/}
            <div 
            className="grid -m-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="500">
                <div className="mb-4 mx-4">
                        <h3 
                        className="text-lg font-bold mb-2"
                        style={{
                            color: darkMode
                            ? 'white'
                            : '#1f2937'
                        }}>
                            Mandated Skills
                        </h3>
                    </div>
                <div className="flex flex-wrap">
                    {skills.map((skill, index) => (
                    <div 
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={`${300 + index * 100}`}
                    className="p-4 w-full lg:w-1/4 md:w-1/2">
                        <div
                        style={{
                            background: darkMode
                            ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                            : 'linear-gradient(to bottom right, #ffffff, #f3f4f6)' ,
                            borderColor: darkMode
                            ? '#374151'
                            : 'e5e7eb'
                        }}
                        className="h-full p-6 rounded-2xl border hover:border-orange-500/50 
                        transition-all duration-300 hover:-translate-y-2 group  
                        hover:shadow-[0_0_30px_rgb(255,165,0,0,0.15)]">
                            <div className="flex items-center mb-6">
                                <div
                                style={{
                                background: darkMode
                                ? 'linear-gradient(to bottom right, #374151, #1f2937)'
                                : 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)'
                                }} 
                                className="w-16 h-16 rounded-xl p-3 flex items-center 
                                justify-center group-hover:scale-110 transition-transorm 
                                duration-300">
                                    <img 
                                    src={skill.icon}
                                    alt={skill.name}
                                    className='w-full h-full object-contain'
                                    /> 
                                </div>
                                <h3 
                                className="text-2xl font-bold ml-4"
                                style={{
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}> 
                                    {skill.name}
                                    
                                </h3>
                            </div>
                            <div className="mb-2 flex justify-between">
                                <span 
                                className="font-medium"
                                style={{
                                    color: darkMode
                                    ? '#d1d5db'
                                    : '#6b7280'
                                }}>
                                Proficiency
                                </span>
                                <span 
                                style={{ 
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)', 
                                    WebkitBackgroundClip: 'text', 
                                    backgroundClip: 'text', 
                                    color: 'transparent' 
                                    }} 
                                className='font-bold' >
                                    {skill.level}% 
                                </span>
                            </div>
                            <div
                                className='w-full rounded-full h-3 overflow-hidden'
                                style={{
                                    backgroundColor: darkMode ? '#374151' : '#e5e7eb'
                                }}>
                                <div 
                                className={`h-full rounded-full bg-linear-to-r 
                                ${skill.color} transition-all duration 1000 ease-out`}
                                style={{
                                    width:`${skill.level}%` 
                                }}>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t">
                                <div 
                                className="h-1 rounded-full opacity-70 group-hover:w-full
                                transition-all duration-500 w-1/3"
                                style={{
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)'
                                }}>

                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
        
            </div>
            {/*Backend  Skills*/}
            <div 
            className="grid -m-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="500">
                <div className="mb-4 mx-4">
                        <h3 
                        className="text-lg font-bold mb-2"
                        style={{
                            color: darkMode
                            ? 'white'
                            : '#1f2937'
                        }}>
                            Backend Frameworks
                        </h3>
                    </div>
                <div className="flex flex-wrap">
                    {backends.map((be, index) => (
                    <div 
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={`${300 + index * 100}`}
                    className="p-4 w-full lg:w-1/4 md:w-1/2">
                        <div
                        style={{
                            background: darkMode
                            ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                            : 'linear-gradient(to bottom right, #ffffff, #f3f4f6)' ,
                            borderColor: darkMode
                            ? '#374151'
                            : 'e5e7eb'
                        }}
                        className="h-full p-6 rounded-2xl border hover:border-orange-500/50 
                        transition-all duration-300 hover:-translate-y-2 group  
                        hover:shadow-[0_0_30px_rgb(255,165,0,0,0.15)]">
                            <div className="flex items-center mb-6">
                                <div
                                style={{
                                background: darkMode
                                ? 'linear-gradient(to bottom right, #374151, #1f2937)'
                                : 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)'
                                }} 
                                className="w-16 h-16 rounded-xl p-3 flex items-center 
                                justify-center group-hover:scale-110 transition-transorm 
                                duration-300">
                                    <img 
                                    src={be.icon}
                                    alt={be.name}
                                    className='w-full h-full object-contain'
                                    /> 
                                </div>
                                <h3 
                                className="text-2xl font-bold ml-4"
                                style={{
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}> 
                                    {be.name}
                                    
                                </h3>
                            </div>
                            <div className="mb-2 flex justify-between">
                                <span 
                                className="font-medium"
                                style={{
                                    color: darkMode
                                    ? '#d1d5db'
                                    : '#6b7280'
                                }}>
                                Proficiency
                                </span>
                                <span 
                                style={{ 
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)', 
                                    WebkitBackgroundClip: 'text', 
                                    backgroundClip: 'text', 
                                    color: 'transparent' 
                                    }} 
                                className='font-bold' >
                                    {be.level}% 
                                </span>
                            </div>
                            <div
                                className='w-full rounded-full h-3 overflow-hidden'
                                style={{
                                    backgroundColor: darkMode ? '#374151' : '#e5e7eb'
                                }}>
                                <div 
                                className={`h-full rounded-full bg-linear-to-r 
                                ${be.color} transition-all duration 1000 ease-out`}
                                style={{
                                    width:`${be.level}%`
                                }}>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t">
                                <div 
                                className="h-1 rounded-full opacity-70 group-hover:w-full
                                transition-all duration-500 w-1/3"
                                style={{
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)'
                                }}>

                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
        
            </div>
            {/*Frontend Skills*/}
            <div 
            className="grid -m-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="500">
                <div className="mb-4 mx-4">
                        <h3 
                        className="text-lg font-bold mb-2"
                        style={{
                            color: darkMode
                            ? 'white'
                            : '#1f2937'
                        }}>
                            Frontend Frameworks
                        </h3>
                    </div>
                <div className="flex flex-wrap">
                    {frontends.map((fe, index) => (
                    <div 
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={`${300 + index * 100}`}
                    className="p-4 w-full lg:w-1/4 md:w-1/2">
                        <div
                        style={{
                            background: darkMode
                            ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                            : 'linear-gradient(to bottom right, #ffffff, #f3f4f6)' ,
                            borderColor: darkMode
                            ? '#374151'
                            : 'e5e7eb'
                        }}
                        className="h-full p-6 rounded-2xl border hover:border-orange-500/50 
                        transition-all duration-300 hover:-translate-y-2 group  
                        hover:shadow-[0_0_30px_rgb(255,165,0,0,0.15)]">
                            <div className="flex items-center mb-6">
                                <div
                                style={{
                                background: darkMode
                                ? 'linear-gradient(to bottom right, #374151, #1f2937)'
                                : 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)'
                                }} 
                                className="w-16 h-16 rounded-xl p-3 flex items-center 
                                justify-center group-hover:scale-110 transition-transorm 
                                duration-300">
                                    <img 
                                    src={fe.icon}
                                    alt={fe.name}
                                    className='w-full h-full object-contain'
                                    /> 
                                </div>
                                <h3 
                                className="text-2xl font-bold ml-4"
                                style={{
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}> 
                                    {fe.name}
                                    
                                </h3>
                            </div>
                            <div className="mb-2 flex justify-between">
                                <span 
                                className="font-medium"
                                style={{
                                    color: darkMode
                                    ? '#d1d5db'
                                    : '#6b7280'
                                }}>
                                Proficiency
                                </span>
                                <span 
                                style={{ 
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)', 
                                    WebkitBackgroundClip: 'text', 
                                    backgroundClip: 'text', 
                                    color: 'transparent' 
                                    }} 
                                className='font-bold' >
                                    {fe.level}% 
                                </span>
                            </div>
                            <div
                                className='w-full rounded-full h-3 overflow-hidden'
                                style={{
                                    backgroundColor: darkMode ? '#374151' : '#e5e7eb'
                                }}>
                                <div 
                                className={`h-full rounded-full bg-linear-to-r 
                                ${fe.color} transition-all duration 1000 ease-out`}
                                style={{
                                    width:`${fe.level}%`
                                }}>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t">
                                <div 
                                className="h-1 rounded-full opacity-70 group-hover:w-full
                                transition-all duration-500 w-1/3"
                                style={{
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)'
                                }}>

                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
        
            </div>
            
            {/*CSS Framework Skills*/}
            <div 
            className="grid -m-4 mb-6"
            data-aos="fade-up"
            data-aos-delay="500">
                <div className="mb-4 mx-4">
                        <h3 
                        className="text-lg font-bold mb-2"
                        style={{
                            color: darkMode
                            ? 'white'
                            : '#1f2937'
                        }}>
                            CSS Frameworks and Libraries
                        </h3>
                    </div>
                <div className="flex flex-wrap">
                    {cssfw.map((css, index) => (
                    <div 
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={`${300 + index * 100}`}
                    className="p-4 w-full lg:w-1/4 md:w-1/2">
                        <div
                        style={{
                            background: darkMode
                            ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                            : 'linear-gradient(to bottom right, #ffffff, #f3f4f6)' ,
                            borderColor: darkMode
                            ? '#374151'
                            : 'e5e7eb'
                        }}
                        className="h-full p-6 rounded-2xl border hover:border-orange-500/50 
                        transition-all duration-300 hover:-translate-y-2 group  
                        hover:shadow-[0_0_30px_rgb(255,165,0,0,0.15)]">
                            <div className="flex items-center mb-6">
                                <div
                                style={{
                                background: darkMode
                                ? 'linear-gradient(to bottom right, #374151, #1f2937)'
                                : 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)'
                                }} 
                                className="w-16 h-16 rounded-xl p-3 flex items-center 
                                justify-center group-hover:scale-110 transition-transorm 
                                duration-300">
                                    <img 
                                    src={css.icon}
                                    alt={css.name}
                                    className='w-full h-full object-contain'
                                    /> 
                                </div>
                                <h3 
                                className="text-2xl font-bold ml-4"
                                style={{
                                    color: darkMode
                                    ? 'white'
                                    : '#1f2937'
                                }}> 
                                    {css.name}
                                    
                                </h3>
                            </div>
                            <div className="mb-2 flex justify-between">
                                <span 
                                className="font-medium"
                                style={{
                                    color: darkMode
                                    ? '#d1d5db'
                                    : '#6b7280'
                                }}>
                                Proficiency
                                </span>
                                <span 
                                style={{ 
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)', 
                                    WebkitBackgroundClip: 'text', 
                                    backgroundClip: 'text', 
                                    color: 'transparent' 
                                    }} 
                                className='font-bold' >
                                    {css.level}% 
                                </span>
                            </div>
                            <div
                                className='w-full rounded-full h-3 overflow-hidden'
                                style={{
                                    backgroundColor: darkMode ? '#374151' : '#e5e7eb'
                                }}>
                                <div 
                                className={`h-full rounded-full bg-linear-to-r 
                                ${css.color} transition-all duration 1000 ease-out`}
                                style={{
                                    width:`${css.level}%`
                                }}>
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t">
                                <div 
                                className="h-1 rounded-full opacity-70 group-hover:w-full
                                transition-all duration-500 w-1/3"
                                style={{
                                    background: 'linear-gradient(to right, #f97316, #f59e0b)'
                                }}>

                                </div>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
        
            </div>
        </div>
    </div>
    </section>

  )
}

export default Skills