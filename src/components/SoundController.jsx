import { motion } from "framer-motion";

const SoundController = () => {
  return (
    <div>
      <div className="h-[200px] w-[70px]  rounded-full border border-white overflow-hidden flex  relative">
        <motion.div
          drag={"y"}
          dragMomentum={false}
          dragConstraints={{
            height: 50,
            bottom: 150,
            top: 0,
          }}
          dragDirectionLock
          dragElastic={0.1}
          initial={{ height: 0 }}
          animate={{
            height: [100, 80, 120, 150, 200],
            transition: {
              duration: 5,
            },
          }}
          className=" w-full bg-white absolute bottom-0"
        />
      </div>
    </div>
  );
};
export default SoundController;
