import { motion, useReducedMotion } from "framer-motion";
import {
  MailOutlined,
  PhoneOutlined,
  GithubOutlined,
  LinkedinOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { personalInfo } from "../../data/personalInfo";
import { useContactModal } from "../../context/ContactModalContext";
import { normalizeUrl, externalLinkProps } from "../../utils/links";

const EASE = [0.22, 1, 0.36, 1];

const Hero = () => {
  const { openContactModal } = useContactModal();
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.08 },
    },
  };

  const item = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE },
    },
  };

  const imageAnim = {
    hidden: reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9, x: 24 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.7, ease: EASE, delay: 0.15 },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex items-center py-5 sm:py-14 md:py-16 px-4 sm:px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.1),transparent_45%)]" />

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          <motion.div
            className="text-center md:text-left"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={item} className="inline-block px-4 py-2 bg-sky-500/10 border border-sky-500/20 rounded-full mb-4 sm:mb-6">
              <span className="text-sky-400 text-sm font-medium inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
                </span>
                {personalInfo.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 leading-tight text-white"
            >
              {personalInfo.firstName}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
                {personalInfo.lastName}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 mb-3 sm:mb-4"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              variants={item}
              className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto md:mx-0"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8"
            >
              <motion.button
                type="button"
                onClick={openContactModal}
                whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="bg-gradient-to-r from-blue-600 to-sky-500 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium text-white hover:shadow-xl hover:shadow-sky-500/30 transition-shadow flex items-center gap-2"
              >
                <MailOutlined /> Get In Touch
              </motion.button>
              <motion.a
                href={personalInfo.resume}
                {...externalLinkProps}
                whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="bg-white/5 border border-white/10 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium text-white hover:bg-white/10 hover:border-sky-500/30 transition-colors flex items-center gap-2"
              >
                <FileTextOutlined /> View CV
              </motion.a>
              <motion.a
                href={normalizeUrl(personalInfo.contact.github)}
                {...externalLinkProps}
                whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="bg-white/5 border border-white/10 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium text-white hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <GithubOutlined /> View Work
              </motion.a>
            </motion.div>

            <motion.div
              variants={item}
              className="flex items-center justify-center md:justify-start gap-5 sm:gap-6 text-gray-400"
            >
              {[
                {
                  href: normalizeUrl(personalInfo.contact.linkedin),
                  icon: <LinkedinOutlined className="text-2xl" />,
                  label: "LinkedIn",
                },
                {
                  href: normalizeUrl(personalInfo.contact.github),
                  icon: <GithubOutlined className="text-2xl" />,
                  label: "GitHub",
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  {...externalLinkProps}
                  aria-label={social.label}
                  whileHover={reduceMotion ? undefined : { y: -3, color: "#38bdf8" }}
                  className="hover:text-sky-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
              <motion.button
                type="button"
                onClick={openContactModal}
                aria-label="Email"
                whileHover={reduceMotion ? undefined : { y: -3, color: "#38bdf8" }}
                className="hover:text-sky-400 transition-colors"
              >
                <MailOutlined className="text-2xl" />
              </motion.button>
              <motion.button
                type="button"
                onClick={openContactModal}
                aria-label="Phone"
                whileHover={reduceMotion ? undefined : { y: -3, color: "#38bdf8" }}
                className="hover:text-sky-400 transition-colors"
              >
                <PhoneOutlined className="text-2xl" />
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="w-full flex justify-center md:justify-end"
            variants={imageAnim}
            initial="hidden"
            animate="visible"
          >
            <div className="relative w-56 sm:w-64 md:w-72 lg:w-80">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 rounded-full blur-3xl opacity-30 animate-pulse" />

              <motion.div
                className="relative p-1 bg-gradient-to-br from-sky-400 via-blue-500 to-blue-700 rounded-3xl shadow-2xl shadow-sky-500/50"
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -8, 0] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div className="bg-gradient-to-br from-[#0a0f1e] to-[#1a1f2e] rounded-3xl p-2">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                    <div className="relative">
                      <img
                        src={personalInfo.image}
                        alt={personalInfo.name}
                        className="relative w-full h-auto rounded-2xl shadow-2xl ring-2 ring-white/10 group-hover:ring-sky-400/50 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>

                  <div className="absolute top-0 left-0 w-16 sm:w-20 h-16 sm:h-20 border-t-2 border-l-2 border-sky-400 rounded-tl-3xl" />
                  <div className="absolute bottom-0 right-0 w-16 sm:w-20 h-16 sm:h-20 border-b-2 border-r-2 border-blue-500 rounded-br-3xl" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
