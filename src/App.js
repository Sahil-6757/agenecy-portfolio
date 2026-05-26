// App.jsx
import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
  FaSearch,
  FaLaptopCode,
  FaUsers,
  FaGoogle,
  FaPalette,
  FaVideo,
  FaShoppingCart,
  FaCrown,
  FaRobot,
} from "react-icons/fa";

import heroImage from "./assets/agency-banner.jpeg"; // Replace with your uploaded image

const services = [
  {
    title: "Social Media Management",
    desc: "Grow your audience, build brand loyalty, and manage engagement across all major platforms.",
    icon: <FaUsers />,
  },
  {
    title: "Meta Ads",
    desc: "High-converting Facebook & Instagram ad campaigns designed to maximize sales and ROI.",
    icon: <FaFacebook />,
  },
  {
    title: "Google Ads",
    desc: "Targeted PPC campaigns that reach high-intent customers actively searching for your services.",
    icon: <FaGoogle />,
  },
  {
    title: "Search Engine Optimization (SEO)",
    desc: "Rank higher on Google, capture organic traffic, and secure long-term business growth.",
    icon: <FaSearch />,
  },
  {
    title: "Content Creation",
    desc: "Stunning graphics, post designs, and customized creative assets that define your brand identity.",
    icon: <FaPalette />,
  },
  {
    title: "Video Editing & Motion Graphics",
    desc: "Professional video edits, social reels, and scroll-stopping motion graphics to captivate viewers.",
    icon: <FaVideo />,
  },
  {
    title: "Website Design & Development",
    desc: "Modern, high-performance, secure, and fully responsive business websites built for conversions.",
    icon: <FaLaptopCode />,
  },
  {
    title: "E-Commerce Solutions",
    desc: "End-to-end online store setups, checkout optimization, and automated sales funnel designs.",
    icon: <FaShoppingCart />,
  },
  {
    title: "Branding & Identity Design",
    desc: "Custom logo design, brand guides, styling sheets, and cohesive brand messaging assets.",
    icon: <FaCrown />,
  },
  {
    title: "YouTube Growth & SEO",
    desc: "Complete video and channel optimization, ranking strategies, and growth solutions.",
    icon: <FaYoutube />,
  },
  {
    title: "Email Marketing & Automation",
    desc: "Automated customer flows, high-converting newsletters, and targeted email sequence funnels.",
    icon: <FaEnvelope />,
  },
  {
    title: "AI Automation & Chatbots",
    desc: "Intelligent chatbot configurations and automation workflows to scale your client operations.",
    icon: <FaRobot />,
  },
];

const teamMembers = [
  {
    name: "Faiz Ali",
    role: "Founder & Digital Strategist",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    description:
      "Expert in branding, digital marketing, SEO & business growth.",
  },
  {
    name: "Sara Khan",
    role: "Creative Designer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    description:
      "Creates engaging visuals and modern branding solutions.",
  },
  {
    name: "Ahmed Raza",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    description:
      "Builds fast, scalable, and responsive websites.",
  },
];

const portfolio = [
  {
    title: "Restaurant Website",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  },
  {
    title: "E-Commerce Store",
    image:
      "https://images.unsplash.com/photo-1522199755839-a2bacb67c546",
  },
  {
    title: "Marketing Campaign",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },
];

export default function App() {
  return (
    <div className="bg-black text-white font-sans">
      {/* HERO SECTION */}
      <section className="min-h-screen relative flex items-center justify-center">
        <img
          src={heroImage}
          alt="Agency"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-extrabold text-yellow-400 leading-tight uppercase tracking-wider">
            Grow Your Business
          </h1>

          <p className="text-xl md:text-2xl mt-6 text-gray-200 font-semibold tracking-wide">
            With Powerful Digital Marketing Solutions
          </p>

          <p className="text-lg md:text-xl mt-6 text-yellow-400 font-medium italic max-w-3xl mx-auto border-l-4 border-yellow-400 pl-4 py-2 bg-yellow-400/5 rounded-r-xl">
            "We Don't Just Do Marketing, We Build Brands That Grow."
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] transition duration-300">
              Get Started
            </button>

            <button className="border border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-bold hover:bg-yellow-400 hover:text-black hover:scale-105 transition duration-300">
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-14 uppercase tracking-wider">
            Our Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#121212] p-8 rounded-2xl border border-yellow-500/40 hover:border-yellow-400 hover:shadow-[0_0_25px_rgba(250,204,21,0.2)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="text-5xl text-yellow-400 mb-6 drop-shadow-[0_0_10px_rgba(250,204,21,0.2)]">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-yellow-400">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-14">
            Meet Our Team
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-[#121212] rounded-2xl overflow-hidden border border-yellow-500"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[350px] object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{member.name}</h3>

                  <p className="text-yellow-400 mb-4">{member.role}</p>

                  <p className="text-gray-400">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-20 px-6 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-14">
            Our Portfolio
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((project, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden group relative"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-[300px] w-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-yellow-400">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-yellow-400 mb-14">
            Contact Us
          </h2>

          <form className="bg-[#121212] p-10 rounded-3xl border border-yellow-500">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="bg-black border border-gray-700 p-4 rounded-xl outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none w-full mt-6"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="bg-black border border-gray-700 p-4 rounded-xl outline-none w-full mt-6"
            ></textarea>

            <button className="mt-6 bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-yellow-500 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-3xl font-bold text-yellow-400">
              Faiz Ali Agency
            </h2>

            <p className="text-gray-400 mt-2">
              We build brands that grow.
            </p>
          </div>

          <div className="flex gap-5 text-2xl text-yellow-400">
            <FaInstagram />
            <FaFacebook />
            <FaYoutube />
            <FaWhatsapp />
            <FaEnvelope />
          </div>
        </div>
      </footer>
    </div>
  );
}