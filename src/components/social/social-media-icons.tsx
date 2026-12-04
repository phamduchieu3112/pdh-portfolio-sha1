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
          <Link href={href} target="_blank" rel="noopener" aria-label={name}>
            <Icon size={24} aria-hidden="true" />
          </Link>
        </Button>
      ))}
      <span className="inline-flex items-center gap-2 px-2 text-sm text-muted-foreground">
        <SiLinkedin size={20} aria-hidden="true" />
        <span className="sr-only">LinkedIn </span>
        <span lang="vi">Chưa cập nhật</span>
      </span>
    </div>
  );
};

export default SocialMediaButtons;
