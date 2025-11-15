import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socials = [
  { Icon: Github, href: "https://github.com/yourusername", label: "GitHub" },
  { Icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { Icon: Twitter, href: "https://twitter.com/yourusername", label: "Twitter" },
  { Icon: Mail, href: "mailto:you@example.com", label: "Email" },
];

export const SocialLinks = () => (
  <div className="flex space-x-4">
    {socials.map(({ Icon, href, label }) => (
      <a

        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="text-muted-foreground transition-colors hover:text-blue-600"
      >
        <Icon size={22} />
      </a>
    ))}
  </div>
);