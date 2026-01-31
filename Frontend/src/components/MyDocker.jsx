import React from "react";
import { Dock, DockIcon } from "../components/Docker";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

const MyDocker = () => {
  const SOCIALS = [
    {
      name: "GitHub",
      url: "https://github.com/yourusername",
      icon: <Github size={20} />,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/yourusername",
      icon: <Linkedin size={20} />,
    },
    {
      name: "Email",
      url: "mailto:youremail@gmail.com",
      icon: <Mail size={20} />,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center mt-[-10%]">
      <Dock direction="middle" className="pl-10 gap-10 h-18 ">

        {/* ✅ My Projects Button (Hardcoded) */}
        <DockIcon className="">
          <button className=" rounded-xl  text-black font-black hover:cursor-pointer hover:text-white">
            My Projects
          </button>
        </DockIcon>

        {/* ✅ Separator */}
        <div className="h-full w-px bg-gray-400/40 mx-3" />

        {/* ✅ Social Icons */}
        {SOCIALS.map((social) => (
          <DockIcon key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="size-12 flex items-center justify-center
                         rounded-full hover:bg-zinc-200 dark:hover:bg-green-700
                         transition"
            >
              {social.icon}
            </a>
          </DockIcon>
        ))}

      </Dock>

    </div>
  );
};

export default MyDocker;
