import { motion } from "framer-motion";

const XIcon = () => {
  return (
    <div className="relative mx-5">
      <motion.div
        initial={{ height: 0 }}
        animate={{
          height: 100,
          transition: {
            duration: 3,
          },
        }}
        className=" w-[5px] bg-amber-400 rotate-45 absolute top-0 right-0"
      />
      <motion.div
        initial={{ height: 0 }}
        animate={{
          height: 100,
          transition: {
            delay: 3,
            duration: 3,
          },
        }}
        className=" w-[5px] bg-amber-400 -rotate-45  absolute top-0 left-0"
      />

      <motion.li
        initial={{ x: -20, opacity: 0 }}
        animate={{
          x: 0,
          opacity: 1,
          transition: {
            default: { type: "spring" },
            opacity: { ease: "linear" },
          },
        }}
      >
        hello
      </motion.li>
    </div>
  );
};
export default XIcon;
