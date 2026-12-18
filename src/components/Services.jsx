import { motion } from "framer-motion";
import { FaCode, FaServer, FaMobile } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: FaCode,
      title: "Frontend Development",
      description:
        "Building responsive and interactive user interfaces with React, Tailwind CSS, and modern web technologies.",
    },
    {
      icon: FaServer,
      title: "Backend Development",
      description:
        "Creating robust APIs and server-side applications with Node.js, Express, and database integration.",
    },
    {
      icon: FaMobile,
      title: "Full-Stack Solutions",
      description:
        "End-to-end application development with seamless frontend-backend integration and deployment.",
    },
  ];

  return (
    <div className="section-divider pb-20">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-bold text-ivory"
      >
        Tech <span className="text-champagne font-light">Stack</span>
      </motion.h1>

      <div className="w-full px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100,
              }}
              viewport={{ once: true }}
              className="group relative"
            >
              <motion.div
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="relative h-full glass-card rounded-2xl hover:border-champagne/40 overflow-hidden cursor-pointer transition-colors"
              >
                <div className="relative z-10 p-8 flex flex-col items-center">
                  <motion.div
                    whileHover={{
                      scale: 1.2,
                      rotate: [0, -10, 10, -10, 0],
                      transition: { duration: 0.5 },
                    }}
                    className="mb-6 relative"
                  >
                    <div className="relative bg-champagne/10 p-6 rounded-2xl border border-champagne/25 group-hover:border-champagne transition-colors duration-300">
                      <service.icon className="text-5xl text-champagne group-hover:text-ivory transition-colors" />
                    </div>
                  </motion.div>

                  <h3 className="text-xl font-bold text-center mb-4 text-ivory group-hover:text-champagne transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-muted-gray text-center text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "60%" }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                    className="h-px mt-6 bg-gradient-to-r from-transparent via-champagne to-transparent rounded-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
