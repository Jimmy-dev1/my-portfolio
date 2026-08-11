import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  type LucideIcon,
} from "lucide-react";

export const email = "salemagama215@gmail.com";
export const phone = "+234 908 543 4737";
export const location = "Kaduna, Nigeria";

export type ContactMethod = {
  icon: LucideIcon;
  title: string;
  value: string;
  link: string;
};

export const contactMethods: ContactMethod[] = [
  { icon: Mail, title: "Email", value: email, link: `mailto:${email}` },
  { icon: Phone, title: "Phone", value: phone, link: `tel:${phone.replace(/\s/g, "")}` },
  { icon: MapPin, title: "Location", value: location, link: "#" },
];

export type SocialLink = {
  id: string;
  icon: LucideIcon;
  name: string;
  url: string;
  color: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    icon: Github,
    name: "GitHub",
    url: "https://github.com/Jimmy-dev1",
    color: "hover:text-foreground",
  },
  {
    id: "linkedin",
    icon: Linkedin,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/salem-amaga-140269376",
    color: "hover:text-blue-400",
  },
  {
    id: "twitter",
    icon: Twitter,
    name: "Twitter",
    url: "https://twitter.com/AmagaSalem",
    color: "hover:text-sky-400",
  },
  {
    id: "instagram",
    icon: Instagram,
    name: "Instagram",
    url: "https://instagram.com/_iam_salem",
    color: "hover:text-pink-400",
  },
];

export const pickSocialLinks = (...ids: string[]): SocialLink[] =>
  ids
    .map((id) => socialLinks.find((link) => link.id === id))
    .filter((link): link is SocialLink => Boolean(link));
