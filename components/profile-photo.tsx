import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { siteConfig } from "@/data/site";

type ProfilePhotoProps = {
  className: string;
  sizes: string;
  priority?: boolean;
};

/**
 * Reusable profile-photo slot.
 * Add a photo at public/profile-photo.png and set profileImage in data/site.ts
 * to "/profile-photo.png". Until then, a designed initials placeholder appears.
 */
export function ProfilePhoto({ className, sizes, priority = false }: ProfilePhotoProps) {
  return (
    <div className={className}>
      {siteConfig.profileImage ? (
        <Image
          src={siteConfig.profileImage}
          alt={`Profile photo of ${siteConfig.name}`}
          width={1164}
          height={1351}
          priority={priority}
          sizes={sizes}
          className="profile-photo-image"
        />
      ) : (
        <div className="profile-photo-placeholder" role="img" aria-label={`${siteConfig.name} profile photo placeholder`}>
          <div className="profile-photo-placeholder-icon"><ImagePlus size={20} /></div>
          <strong>{siteConfig.initials}</strong>
          <span>PROFILE PHOTO</span>
          <small>PERSONAL PROFILE</small>
        </div>
      )}
    </div>
  );
}
