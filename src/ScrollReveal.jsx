import { motion } from "framer-motion";

const ScrollReveal = () => {
  return (
    <div>
      {Array(10)
        .fill(null)
        .map((box, i) => (
          <motion.div
            drag
            dragMomentum={false}
            key={i}
            className="h-[300px] w-52 bg-amber-500 mb-5"
            initial={{ x: -50, opacity: 0.5 }}
            whileInView={{
              once: true,
              x: 0,
              opacity: 1,
              transition: {
                duration: 2,
              },
            }}
          />
        ))}
    </div>
  );
};
export default ScrollReveal;
