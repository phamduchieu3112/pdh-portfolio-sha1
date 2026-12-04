import { Button } from "../ui/button";
import { SiFacebook, SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: SiGithub,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: SiLinkedin,
  },
  {
    name: "X",
    href: config.social.twitter,
    icon: SiX,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: SiInstagram,
  },
  {
    name: "Facebook",
    href: config.social.facebook,
    icon: SiFacebook,
  },
];

const SocialMediaButtons = () => {
  return (
    <div className="z-10 flex flex-wrap items-center justify-center">
      {BUTTONS.map(({ name, href, icon: Icon }) => (
        <Button asChild variant="ghost" size="icon" key={name}>
          <Link href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
            <Icon size={24} aria-hidden="true" />
          </Link>
        </Button>
      ))}
    </div>
  );
};

export default SocialMediaButtons;
