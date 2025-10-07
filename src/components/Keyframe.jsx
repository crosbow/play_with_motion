import { motion } from "framer-motion";

const Keyframe = () => {
  return (
    <div className="flex justify-center flex-col">
      <motion.div
        animate={{
          scale: [1, 1.2, 1, 1.5, 1],
          rotate: [0, 50, 80, 140, 0],
          borderRadius: [10, 50, 100, 20, 10],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.2, 0.5, 0.8, 1],
          repeat: Infinity,
          repeatDelay: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0,
        }}
        className="h-32 w-32 bg-amber-500 rounded-sm"
      />
    </div>
  );
};
export default Keyframe;
