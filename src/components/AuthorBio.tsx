import Image from "next/image";
import Link from "next/link";

interface AuthorProfile {
  name: string;
  photo: string;
  tagline: string;
  bio: string;
  url?: string;
  photoSize?: number;
}

const RYAN: AuthorProfile = {
  name: "Ryan Estes",
  photo: "/ryan-estes.png",
  tagline: "Investor • Founder • Creator",
  bio: "Ryan Estes is co-founder of Kitcaster, an eight-figure bootstrapped podcast booking agency acquired by Moburst in 2025. He created AI for Founders, a podcast, newsletter, and workshop platform reaching 47,000+ entrepreneurs and CEOs. Based in Denver, Colorado.",
  url: "https://www.linkedin.com/in/estesryan/",
};

const AUTHORS: Record<string, AuthorProfile> = {
  "Palmer White": {
    name: "Palmer White",
    photo: "/authors/palmer-white.png",
    tagline: "Food & Travel Writer",
    photoSize: 128,
    bio: "Originally from the East Coast, Palmer is a Denver-based food and travel writer and former line cook. Her writing explores the people, places, and culinary traditions behind food, with a particular interest in the characters and kitchens that shape Denver's dining scene. When she's not writing or eating her way around the city, she's probably planning her next trip or cooking at home.",
  },
};

export default function AuthorBio({ author }: { author?: string }) {
  const profile = (author && AUTHORS[author]) || RYAN;
  const size = profile.photoSize ?? 80;
  return (
    <div className="mt-12 mb-8 p-6 bg-card border border-border rounded-2xl shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        Written by
      </p>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={size}
            height={size}
            style={{ width: size, height: size }}
            className="rounded-full object-cover"
          />
        </div>
        <div>
          {profile.url ? (
            <Link
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-foreground hover:text-primary transition-colors"
            >
              {profile.name}
            </Link>
          ) : (
            <p className="text-lg font-bold text-foreground">{profile.name}</p>
          )}
          <p className="text-sm text-muted-foreground mb-2">{profile.tagline}</p>
          <p className="text-sm text-foreground/80 leading-relaxed">{profile.bio}</p>
        </div>
      </div>
    </div>
  );
}
