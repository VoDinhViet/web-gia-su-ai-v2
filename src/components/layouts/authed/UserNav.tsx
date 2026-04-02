import { Avatar, AvatarFallback, AvatarImage } from "#/components/ui/avatar";
import { Button } from "#/components/ui/button";

export default function UserNav({ profile }: { profile?: any }) {
  return (
    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
      <Avatar className="h-8 w-8">
        <AvatarImage src={profile?.avatarUrl} alt={profile?.name ?? "@user"} />
        <AvatarFallback>{profile?.name?.charAt(0) ?? "U"}</AvatarFallback>
      </Avatar>
    </Button>
  );
}
