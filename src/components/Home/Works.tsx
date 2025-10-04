"use client";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { motion } from "motion/react";

const IMAGES: string[] = [
  "/assets/rain.png",
  "/assets/strawberry.png",
  "/assets/Untitled_Artwork.png",
  "/assets/Untitled_Artwork_1.png",
  "/assets/Untitled_Artwork_2.png",
  "/assets/Untitled_Artwork_3.png",
  "/assets/Untitled_Artwork_4.png",
  "/assets/Untitled_Artwork_5.png",
  "/assets/Untitled_Artwork_6.png",
  "/assets/Untitled_Artwork_7.png",
  "/assets/Untitled_Artwork_8.png",
];

export const Works = ({
  images = IMAGES,
  className,
}: {
  images?: string[];
  className?: string;
}) => {
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const translateThird = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const third = Math.ceil(images.length / 3);

  const firstPart = images.slice(0, third);
  const secondPart = images.slice(third, 2 * third);
  const thirdPart = images.slice(2 * third);

  return (
    <div className={className}>
      {/* Desktop Parallax Version */}
      <div className="hidden md:block">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start mx-auto gap-2 py-15 px-10"
          ref={gridRef}
        >
          <div className="grid gap-2">
            {firstPart.map((el, idx) => (
              <motion.div style={{ y: translateFirst }} key={"grid-1" + idx}>
                <img
                  src={el}
                  className="w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                  alt="thumbnail"
                  onContextMenu={(e) => e.preventDefault()}
                  draggable="false"
                />
              </motion.div>
            ))}
          </div>
          <div className="grid gap-2">
            {secondPart.map((el, idx) => (
              <motion.div style={{ y: translateSecond }} key={"grid-2" + idx}>
                <img
                  src={el}
                  className="w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                  alt="thumbnail"
                  onContextMenu={(e) => e.preventDefault()}
                  draggable="false"
                />
              </motion.div>
            ))}
          </div>
          <div className="grid gap-2">
            {thirdPart.map((el, idx) => (
              <motion.div style={{ y: translateThird }} key={"grid-3" + idx}>
                <img
                  src={el}
                  className="w-full object-cover object-left-top rounded-lg !m-0 !p-0"
                  alt="thumbnail"
                  onContextMenu={(e) => e.preventDefault()}
                  draggable="false"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Flex Version */}
      <div className="md:hidden">
        <div className="flex flex-col gap-4 p-4">
          {images.map((el, idx) => (
            <img
              key={idx}
              src={el}
              className="w-full object-cover object-left-top rounded-lg !m-0 !p-0"
              alt="thumbnail"
              onContextMenu={(e) => e.preventDefault()}
              draggable="false"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
