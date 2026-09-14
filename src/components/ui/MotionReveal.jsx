import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "../../utils/motionVariants";

/**
 * Scroll reveal that never permanently hides content.
 * Falls back to visible if reduced-motion is on.
 */
const MotionReveal = ({
  children,
  className = "",
  variants = fadeUp,
  once = true,
  amount = 0.08,
  as = "div",
  ...rest
}) => {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (reduceMotion) {
    const Tag = as === "div" ? "div" : as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "120px 0px 120px 0px" }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default MotionReveal;
