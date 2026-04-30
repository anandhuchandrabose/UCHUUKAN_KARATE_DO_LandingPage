import React from "react";
import { motion } from "framer-motion";
import "./Transition.css";

type TransitionProps = Record<string, unknown>;

const Transition = <P extends TransitionProps>(
  Page: React.ComponentType<P>
) => {
  const WithTransition: React.FC<P> = (props) => {
    return (
      <>
        <Page {...props} />

        <motion.div
          className="slide-in"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.75, ease: [0.83, 0, 0.17, 1] }}
        />

        <motion.div
          className="slide-out"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: [0.83, 0, 0.17, 1] }}
        />
      </>
    );
  };

  return WithTransition;
};

export default Transition;
