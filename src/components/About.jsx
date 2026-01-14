import { motion } from "framer-motion";
import { assets } from "../assets/assets";


function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-dark-200">

  <div className="container mx-auto px-6">
    <h2 className="text-3xl font-bold text-center mb-4">
      About <span className="text-purple">Me</span>
    </h2>
    <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
      Get to know more about my background and passion
    </p>
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/2 rounded-2xl overflow-hidden">
        <motion.img
          className="w-full h-full object-cover"
          whileInView={{opacity:1,y:0}}
          initial={{opacity:0,y:50}}
          transition={{duration:0.6,ease:"easeOut"}}
          viewPort={{once:false,amount:0.2}}
          alt="Profile"
          src={assets.swapnilpic}
          
        />
      </div>
      <motion.div
        className="md:w-1/2"
          whileInView={{opacity:1,y:0}}
          initial={{opacity:0,y:50}}
          transition={{duration:0.6,ease:"easeOut"}}
          viewPort={{once:false,amount:0.2}}
      >
        <div className=" rounded-2xl p-8">
          <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
          <p className="text-gray-300 mb-6">
            I'm a passionate full-stack developer with over 5 years of
            experience creating digital solutions for businesses around the
            world. My journey started with basic HTML/CSS websites and has
            evolved into building complex web applications with modern
            frameworks.
          </p>
          <p className="text-gray-300 mb-12">
            When I'm not coding, you can find me exploring new technologies,
            contributing to open-source projects, or sharing my knowledge
            through tech blogs and tutorials. I believe in continuous learning
            and pushing the boundaries of what's possible on the web.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="text-purple text-4xl mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 352 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M96.06 454.35c.01 6.29 1.87 12.45 5.36 17.69l17.09 25.69a31.99 31.99 0 0 0 26.64 14.28h61.71a31.99 31.99 0 0 0 26.64-14.28l17.09-25.69a31.989 31.989 0 0 0 5.36-17.69l.04-38.35H96.01l.05 38.35zM0 176c0 44.37 16.45 84.85 43.56 115.78 16.52 18.85 42.36 58.23 52.21 91.45.04.26.07.52.11.78h160.24c.04-.26.07-.51.11-.78 9.85-33.22 35.69-72.6 52.21-91.45C335.55 260.85 352 220.37 352 176 352 78.61 272.91-.3 175.45 0 73.44.31 0 82.97 0 176zm176-80c-44.11 0-80 35.89-80 80 0 8.84-7.16 16-16 16s-16-7.16-16-16c0-61.76 50.24-112 112-112 8.84 0 16 7.16 16 16s-7.16 16-16 16z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovative</h3>
              <p className="text-gray-400">
                I love creating unique solutions to complex problems with
                cutting-edge technologies.
              </p>
            </div>
            <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="text-purple text-4xl mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M167.02 309.34c-40.12 2.58-76.53 17.86-97.19 72.3-2.35 6.21-8 9.98-14.59 9.98-11.11 0-45.46-27.67-55.25-34.35C0 439.62 37.93 512 128 512c75.86 0 128-43.77 128-120.19 0-3.11-.65-6.08-.97-9.13l-88.01-73.34zM457.89 0c-15.16 0-29.37 6.71-40.21 16.45C213.27 199.05 192 203.34 192 257.09c0 13.7 3.25 26.76 8.73 38.7l63.82 53.18c7.21 1.8 14.64 3.03 22.39 3.03 62.11 0 98.11-45.47 211.16-256.46 7.38-14.35 13.9-29.85 13.9-45.99C512 20.64 486 0 457.89 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Design Oriented</h3>
              <p className="text-gray-400">
                Beautiful design and user experience are at the heart of
                everything I create.
              </p>
            </div>
            <div className="bg-dark-300 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
              <div className="text-purple text-4xl mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 640 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Clean Code</h3>
              <p className="text-gray-400">
                I write maintainable, efficient code following best practices
                and modern patterns.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
    </motion.div>
  );
}

export default About;
