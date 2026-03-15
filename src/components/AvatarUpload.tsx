import { Camera } from "lucide-react";

interface AvatarUploadProps {
  src?: string;
  name: string;
}

const AvatarUpload = ({ src, name }: AvatarUploadProps) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="relative inline-block">
      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-secondary">
        {src ? (
          <img src={src} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span className="text-2xl font-bold text-secondary-foreground">
            {initials}
          </span>
        )}
      </div>
      <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
        <Camera className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AvatarUpload;
