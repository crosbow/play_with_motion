import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

function Modal() {
  const [show, setShow] = useState(true);
  return (
    <div className="flex justify-center flex-col">
      <motion.button
        whileHover={{ scale: 0.95 }}
        whileTap={{ scale: 1.05 }}
        className="bg-amber-600 px-2 py-1 rounded-sm mb-2"
        onClick={() => setShow((prev) => !prev)}
      >
        {show ? "Hide" : "Show"}
      </motion.button>

      <AnimatePresence initial={false}>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0,
            }}
            className="h-32 w-32 bg-amber-500 rounded-sm"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Modal;
