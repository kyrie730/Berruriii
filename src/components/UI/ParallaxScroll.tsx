import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const ParallaxScroll = ({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) => {
  const gridRef = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    container: gridRef,
    offset: ["start start", "end start"],
  });

  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const translateThird = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const third = Math.ceil(images.length / 3);

  const firstPart = images.slice(0, third);
  const secondPart = images.slice(third, 2 * third);
  const thirdPart = images.slice(2 * third);

  return (
    <div className={cn("w-full", className)}>
      {/* Desktop Parallax Version */}
      <div className="hidden md:block">
        <div
          className="h-[60vh] min-h-[400px] overflow-y-auto w-full"
          ref={gridRef}
        >
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start max-w-5xl mx-auto gap-6 md:gap-10 py-20 md:py-40 px-4 md:px-10"
            ref={gridRef}
          >
            <div className="grid gap-10">
              {firstPart.map((el, idx) => (
                <motion.div style={{ y: translateFirst }} key={"grid-1" + idx}>
                  <img
                    src={el}
                    className="h-48 md:h-80 w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                    height="400"
                    width="400"
                    alt="thumbnail"
                  />
                </motion.div>
              ))}
            </div>
            <div className="grid gap-10">
              {secondPart.map((el, idx) => (
                <motion.div style={{ y: translateSecond }} key={"grid-2" + idx}>
                  <img
                    src={el}
                    className="h-48 md:h-80 w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                    height="400"
                    width="400"
                    alt="thumbnail"
                  />
                </motion.div>
              ))}
            </div>
            <div className="grid gap-10">
              {thirdPart.map((el, idx) => (
                <motion.div style={{ y: translateThird }} key={"grid-3" + idx}>
                  <img
                    src={el}
                    className="h-48 md:h-80 w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                    height="400"
                    width="400"
                    alt="thumbnail"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Flex Version */}
      <div className="md:hidden">
        <div className="flex flex-col gap-4 p-4 overflow-y-auto max-h-[60vh]">
          {images.map((el, idx) => (
            <img
              key={idx}
              src={el}
              className="w-full h-48 object-cover rounded-lg"
              alt="thumbnail"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
