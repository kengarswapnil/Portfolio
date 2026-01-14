import React from 'react'
import { motion } from 'framer-motion'

const Skill = () => {
  return (
    <motion.div
        
          whileInView={{opacity:1,y:0}}
          initial={{opacity:0,y:50}}
          transition={{duration:0.6,ease:"easeOut"}}
          viewPort={{once:false,amount:0.2}}
          id="skills"
          className = 'py-20 bg-dark-100'
      >
   
  <div className="container mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-4">
      My <span className="text-purple">Skills</span>
    </h2>
    <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
      Technologies I work with to bring ideas to life
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 512 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z" />
          </svg>
          <h3 className="text-xl font-semibold">Frontend Development</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Building responsive and interactive user interfaces with modern
          frameworks.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            React
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Vue.js
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Angular
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            TypeScript
          </span>
        </div>
      </div>
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 512 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M480 160H32c-17.673 0-32-14.327-32-32V64c0-17.673 14.327-32 32-32h448c17.673 0 32 14.327 32 32v64c0 17.673-14.327 32-32 32zm-48-88c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24zm-64 0c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24zm112 248H32c-17.673 0-32-14.327-32-32v-64c0-17.673 14.327-32 32-32h448c17.673 0 32 14.327 32 32v64c0 17.673-14.327 32-32 32zm-48-88c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24zm-64 0c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24zm112 248H32c-17.673 0-32-14.327-32-32v-64c0-17.673 14.327-32 32-32h448c17.673 0 32 14.327 32 32v64c0 17.673-14.327 32-32 32zm-48-88c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24zm-64 0c-13.255 0-24 10.745-24 24s10.745 24 24 24 24-10.745 24-24-10.745-24-24-24z" />
          </svg>
          <h3 className="text-xl font-semibold">Backend Development</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Creating robust server-side applications and RESTful APIs.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Node.js
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Express
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Django
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Laravel
          </span>
        </div>
      </div>
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 448 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M448 73.143v45.714C448 159.143 347.667 192 224 192S0 159.143 0 118.857V73.143C0 32.857 100.333 0 224 0s224 32.857 224 73.143zM448 176v102.857C448 319.143 347.667 352 224 352S0 319.143 0 278.857V176c48.125 33.143 136.208 48.572 224 48.572S399.874 209.143 448 176zm0 160v102.857C448 479.143 347.667 512 224 512S0 479.143 0 438.857V336c48.125 33.143 136.208 48.572 224 48.572S399.874 369.143 448 336z" />
          </svg>
          <h3 className="text-xl font-semibold">Database Management</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Designing and optimizing databases for performance and scalability.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            MongoDB
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            PostgreSQL
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            MySQL
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Firebase
          </span>
        </div>
      </div>
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 320 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M272 0H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h224c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zM160 480c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm112-108c0 6.6-5.4 12-12 12H60c-6.6 0-12-5.4-12-12V60c0-6.6 5.4-12 12-12h200c6.6 0 12 5.4 12 12v312z" />
          </svg>
          <h3 className="text-xl font-semibold">Mobile Development</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Building cross-platform mobile applications with modern tools.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            React Native
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Flutter
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Ionic
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Swift
          </span>
        </div>
      </div>
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 640 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M537.6 226.6c4.1-10.7 6.4-22.4 6.4-34.6 0-53-43-96-96-96-19.7 0-38.1 6-53.3 16.2C367 64.2 315.3 32 256 32c-88.4 0-160 71.6-160 160 0 2.7.1 5.4.2 8.1C40.2 219.8 0 273.2 0 336c0 79.5 64.5 144 144 144h368c70.7 0 128-57.3 128-128 0-61.9-44-113.6-102.4-125.4z" />
          </svg>
          <h3 className="text-xl font-semibold">Cloud &amp; DevOps</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Deploying and managing applications in cloud environments.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            AWS
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Docker
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Kubernetes
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            CI/CD
          </span>
        </div>
      </div>
      <div className="bg-dark-300 rounded-2xl p-6 skill-card hover:-translate-y-2 transition duration-300 cursor-pointer">
        <div className="flex items-center mb-4">
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 512 512"
            className="w-12 h-12 text-purple mr-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z" />
          </svg>
          <h3 className="text-xl font-semibold">Tools &amp; Technologies</h3>
        </div>
        <p className="text-gray-400 mb-4">
          Essential tools and technologies I use in my development workflow.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Git &amp; GitHub
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Webpack
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Figma
          </span>
          <span className="px-3 py-1 bg-dark-400 rounded-full text-sm">
            Jest
          </span>
        </div>
      </div>
    </div>
  </div>

    </motion.div>
  )
}

export default Skill
