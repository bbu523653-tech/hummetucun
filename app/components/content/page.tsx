"use client";

export default function Content() {
  return (
    <div className="w-full h-[38rem] flex flex-col items-center justify-center text-center gap-6 px-6">
      {/* Info Section */}
      <div className="infos flex flex-col items-center gap-5">
        <h1
          className="text-6xl md:text-8xl w-[90%] font-bold"
          style={{ fontStretch: "110%" }}
        >
          Unlock Ultimate Control with the{" "}
          <span
            className="font-extrabold inline-block"
            style={{
              background:
                "linear-gradient(90deg, rgb(223, 48, 0) 0%, rgb(255, 145, 37) 16.667%, rgb(218, 217, 154) 33.333%, rgb(114, 224, 232) 50%, rgb(20, 163, 214) 66.667%, rgb(72, 12, 168) 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            Perfect Template
          </span>
        </h1>

        <p className="text-lg md:text-xl dark:text-gray-300 text-gray-700 w-[92%] md:w-[64%]">
          Experience a powerful, intuitive, and customizable admin dashboard
          that adapts to your needs. Built for developers, by developers, to
          simplify workflow management and enhance user experiences.
        </p>
      </div>

      {/* Buttons */}
      <div className="btns flex flex-wrap gap-4 justify-center">
        {/* Preview Button */}
        <button
          className="relative px-8 py-3 font-semibold rounded-xl transition-all duration-500 
          bg-white text-black shadow-lg hover:shadow-xl hover:-translate-y-1
          dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          Preview
        </button>

        {/* Gradient Button */}
        <button
          className="relative px-8 py-3 font-semibold rounded-xl text-white transition-all duration-500
          bg-gradient-to-r from-[#ff512f] via-[#f09819] to-[#ff512f] bg-[length:200%_auto]
          hover:bg-right hover:shadow-[0_0_20px_rgba(255,81,47,0.6)] hover:-translate-y-1"
        >
          Get this template from Hummet
        </button>
      </div>
    </div>
  );
}
