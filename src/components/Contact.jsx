import React from "react";
import { motion } from "framer-motion";
import { FaDribbble, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <motion.div>
      <section
        id="contact"
        className="py-20 bg-dark-200"
        style={{ opacity: 1, transform: "none" }}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            Get In <span className="text-purple">Touch</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                    type="text"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                    type="email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                    defaultValue={""}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="text-purple text-2xl mr-4">
                  <FaMapMarkerAlt></FaMapMarkerAlt>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2s">Location</h3>
                  <p className="text-gray-400">Solapur</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-purple text-2xl mr-4">
                  <FaEnvelope></FaEnvelope>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2s">Email:</h3>
                  <p className="text-gray-400">example@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-purple text-2xl mr-4">
                  <FaEnvelope></FaEnvelope>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2s">Phone:</h3>
                  <p className="text-gray-400">91-7583983727</p>
                </div>
              </div>
              <div className="pt-4">
                <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300
"
                  >
                    <FaGithub></FaGithub>
                  </a>
                   <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300
"
                  >
                    <FaLinkedin></FaLinkedin>
                  </a>
                   <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300
"
                  >
                    <FaTwitter></FaTwitter>
                  </a>
                   <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300
"
                  >
                    <FaDribbble></FaDribbble>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;
