import React from 'react';
import { PROFILE_IMAGE_URL, HOBBIES, SOCIAL_LINKS } from '../constants';
import { useTypewriter } from '../hooks/useTypewriter';
import AudioPlayer from './AudioPlayer';
import { Github, Instagram, Gamepad2 } from 'lucide-react';

const ProfileCard: React.FC = () => {
  // Name typewriter: "Kisueer" -> empty -> "Kisueer"
  const nameText = useTypewriter({
    texts: ["Kisueer"],
    typingSpeed: 200,
    deletingSpeed: 100,
    pauseDuration: 3000,
    loop: true
  });

  // Hobbies typewriter: Cycles through hobbies
  const hobbyText = useTypewriter({
    texts: HOBBIES,
    typingSpeed: 100,
    deletingSpeed: 50,
    pauseDuration: 1500,
    loop: true
  });

  return (
    <div className="relative z-10 w-full max-w-lg mx-4 p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center text-center transform transition-all duration-500 hover:border-white hover:shadow-[0_0_35px_rgba(255,255,255,0.3)]">
      {/* Decorative top accent */}
      <div className="absolute top-0 w-1/3 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"></div>

      {/* Profile Picture */}
      <div className="relative mb-6 group">
        <div className="absolute -inset-1 bg-gradient-to-br from-white to-gray-600 rounded-full opacity-75 blur transition duration-500 group-hover:opacity-100 animate-pulse"></div>
        <img 
          src={PROFILE_IMAGE_URL} 
          alt="Profile" 
          className="relative w-32 h-32 rounded-full object-cover border-4 border-black/50 shadow-lg"
        />
      </div>

      {/* Name */}
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono tracking-tight h-16 flex items-center justify-center">
        <span>{nameText}</span>
        <span className="w-1 h-8 md:h-10 bg-white ml-1 animate-blink"></span>
      </h1>

      {/* Hobbies */}
      <div className="h-8 mb-8 flex items-center justify-center text-lg md:text-xl text-gray-300 font-light">
        <span className="mr-2 text-white">{'>'}</span>
        <span className="font-mono">{hobbyText}</span>
        <span className="w-2 h-5 bg-white/50 ml-1 animate-blink"></span>
      </div>

      {/* Music Player */}
      <div className="w-full mb-8">
        <AudioPlayer />
      </div>

      {/* Social Links */}
      <div className="flex items-center justify-center gap-6 w-full">
        <SocialLink 
          href={SOCIAL_LINKS.INSTAGRAM} 
          icon={<Instagram size={24} />} 
          label="kisueerx" 
        />
        <SocialLink 
          href={SOCIAL_LINKS.DISCORD} 
          icon={<Gamepad2 size={24} />} 
          label="Discord" 
        />
        <SocialLink 
          href={SOCIAL_LINKS.GITHUB} 
          icon={<Github size={24} />} 
          label="kisueer" 
        />
      </div>
    </div>
  );
};

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, label }) => {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative p-3 rounded-xl bg-transparent hover:bg-white/20 border border-transparent hover:border-white/50 transition-all duration-300 flex flex-col items-center justify-center gap-2 hover:-translate-y-1"
    >
      <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      {/* Tooltip: just text */}
      <span className="absolute -bottom-8 text-sm font-medium text-white/0 group-hover:text-white transition-all duration-300 whitespace-nowrap translate-y-2 group-hover:translate-y-0 pointer-events-none">
        {label}
      </span>
    </a>
  );
};

export default ProfileCard;