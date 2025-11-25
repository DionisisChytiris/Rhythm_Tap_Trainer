import { motion, AnimatePresence } from "framer-motion";

export default function FeedbackText({ feedback }: { feedback: string | null }) {
  return (
    <AnimatePresence>
      {feedback && (
        <motion.div
          key={feedback}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1.1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="text-4xl font-bold "
        >
          {feedback}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
