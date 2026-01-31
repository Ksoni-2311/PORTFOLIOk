import React from "react"
import { Link } from "react-router-dom"

const AboutMe = () => {
  return (
    <>
    <section className="w-full min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">

      <div className="max-w-5xl w-full bg-gradient-to-br from-amber-900/30 via-gray-900/60 to-black 
        backdrop-blur-xl border border-amber-400/20 rounded-3xl p-10 shadow-2xl">

        {/* Title */}
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-10 text-amber-400">
          About Me
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="space-y-6">

            <h3 className="text-2xl font-semibold text-amber-300">
              Who Am I?
            </h3>

            <p className="text-gray-300 leading-relaxed text-lg">
              Hi, I’m{" "}
              <span className="text-white font-semibold">
                Keshav Soni
              </span>{" "}
              — a passionate MERN Stack Developer and an enthusiastic
              Tech Explorer.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              I am currently pursuing my B.Tech in Information Technology
              at{" "}
              <span >
                <Link  to="https://iiitbhopal.ac.in/" className="text-amber-400 font-medium" >
                IIIT Bhopal
                </Link>
              </span>{" "}
              (Batch of 2028).
            </p>

            <div className="mt-6 flex gap-4 flex-wrap">

              {[
                "MERN Stack",
                "Web Development",
                "DSA",
                "Problem Solving",
                "UI Design",
              ].map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-1 rounded-full border border-amber-400/40
                  text-sm text-amber-300 hover:bg-amber-400 hover:text-black transition"
                >
                  {tag}
                </span>
              ))}

            </div>

          </div>

          {/* Right Side */}
          <div className="space-y-6">

            <h3 className="text-2xl font-semibold text-amber-300">
              Professional Profile
            </h3>

            <p className="text-gray-300 leading-relaxed text-lg">
              I am a dedicated learner focused on building scalable
              web applications using modern technologies.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              I also actively practice Competitive Programming on
              <span className="text-amber-400 font-medium">
                <Link to="https://codeforces.com/profile/Keshav_soni">
                {" "}Codeforces{" "}
                </Link>
                
              </span>
              and
              <span className="text-amber-400 font-medium">
                <Link to="https://www.codechef.com/users/knot_feast_51">
                {" "}CodeChef
                </Link>
              </span>.
            </p>

            {/* Highlight Box */}
            <div className="mt-6 bg-amber-400/10 border border-amber-400/30 
              rounded-xl p-6">

              <h4 className="text-lg font-semibold text-amber-300 mb-2">
                My Goal 
              </h4>

              <p className="text-gray-300">
                To become a skilled Full-Stack Developer and contribute
                to impactful tech solutions while continuously growing
                as a problem solver.
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Quote */}
        <div className="mt-14 text-center">

          <p className="text-gray-400 italic text-lg">
            "Learning every day. Building with passion. Growing with purpose."
          </p>

        </div>

      </div>

    </section>
  </>

)}

export default AboutMe
