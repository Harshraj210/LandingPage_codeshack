import React, { useState, useEffect } from "react";

// --- Configuration ---
const NUM_BARS = 20;
const ANIM_STAGGER_MS = 40;
const BAR_ANIM_DURATION_MS = 500;
const SLIDE_UP_ANIM_DURATION_MS = 800;

const PROGRESS_FILL_DURATION = 1200;
const CURTAIN_WIPE_DURATION = (NUM_BARS * ANIM_STAGGER_MS) + BAR_ANIM_DURATION_MS;

const textToAnimate = "< codeshack />";
const characters = textToAnimate.split('');

function CodeShackPreloader({ onAnimationComplete }) {
  const [bars, setBars] = useState([]);
  const [isHiding, setIsHiding] = useState(false);
  const [totalAnimTime, setTotalAnimTime] = useState(0);
  const [isWipingCurtain, setIsWipingCurtain] = useState(false);

  // This useEffect (for timers) is unchanged and correct
  useEffect(() => {
    setTotalAnimTime(PROGRESS_FILL_DURATION);

    const curtainTimer = setTimeout(() => {
      setIsWipingCurtain(true);
    }, PROGRESS_FILL_DURATION);

    const hideTimer = setTimeout(() => {
      setIsHiding(true);
    }, PROGRESS_FILL_DURATION + CURTAIN_WIPE_DURATION);

    const unmountTimer = setTimeout(() => {
      onAnimationComplete();
    }, PROGRESS_FILL_DURATION + CURTAIN_WIPE_DURATION + SLIDE_UP_ANIM_DURATION_MS);

    return () => {
      clearTimeout(curtainTimer);
      clearTimeout(hideTimer);
      clearTimeout(unmountTimer);
    };
  }, [onAnimationComplete]);

  // This useEffect (for bars) is also unchanged and correct
  useEffect(() => {
    if (isWipingCurtain) {
      const barsArray = [];
      for (let i = 0; i < NUM_BARS; i++) {
        const barStyle = {
          animation: `grow-bar ${BAR_ANIM_DURATION_MS}ms ease-out ${
            i * ANIM_STAGGER_MS
          }ms forwards`,
        };
        barsArray.push(barStyle);
      }
      setBars(barsArray);
    }
  }, [isWipingCurtain]);

  const progressBarStyle = {
    animation: `fill-progress ${totalAnimTime}ms linear forwards`,
  };

  return (
    <div
      className={`
        fixed top-0 left-0 w-screen h-screen bg-black z-[9999]
        grid place-items-center overflow-hidden
        transition-transform duration-800 ease-[cubic-bezier(0.86,0,0.07,1)]
        ${isHiding ? "-translate-y-full" : "translate-y-0"}
      `}
    >
      {/* --- 👇 UPDATED TEXT BLOCK --- */}
      <div
        className="
          flex 
          font-bold
          whitespace-nowrap 
          text-5xl sm:text-6xl md:text-9xl
          
          /* Gradient classes moved to parent */
          bg-clip-text text-transparent
          bg-gradient-to-r from-[#f79533] via-[#f37055] via-[#ef4e7b] 
          via-[#a166ab] via-[#5073b8] via-[#1098ad] via-[#07b39b] to-[#6fba82]

          /* New classes for animation */
          bg-[length:200%_auto] /* Make gradient 2x wide */
          animate-[animate-gradient_3s_ease_infinite] /* Apply animation */
        "
      >
        {characters.map((char, index) => (
          <span
            key={index}
            // Removed all style and animation classes from here
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
      {/* --- END OF UPDATED TEXT BLOCK --- */}

      {/* --- Curtain Bars --- */}
      <div className="absolute top-0 left-0 w-full h-full flex">
        {bars.map((style, index) => (
          <div
            key={index}
            className="flex-grow h-full bg-[#c9e265] origin-bottom scale-y-0"
            style={style}
          />
        ))}
      </div>

      {/* --- Progress Bar --- */}
      <div
        className="
          absolute bottom-0 left-0 w-full 
          h-2 bg-gray-700 overflow-hidden
        "
      >
        {totalAnimTime > 0 && (
          <div
            className="h-full bg-[#c9e265] progress-bar-fill"
            style={progressBarStyle}
          />
        )}
      </div>
    </div>
  );
}

export default CodeShackPreloader;