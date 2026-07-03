import { Star } from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const FavoriteContact = ({
  favContacts,
  onlineUsers,
}: {
  favContacts: any[];
  onlineUsers: string[];
}) => {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="favorites-heading">
      <div className="flex items-center gap-sm mb-md">
        <Star className="text-secondary" />
        <h3
          className="font-title-md text-title-md text-on-surface"
          id="favorites-heading"
        >
          Favorites
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-md lg:gap-lg">
        {favContacts.length === 0 ? (
          <div className="p-md text-body-sm text-on-surface-variant">
            No favorite contacts yet.
          </div>
        ) : (
          favContacts.map((person) => (
            <div
              key={person._id}
              className="glass-card rounded-xl p-md flex flex-col items-center text-center min-w-0"
            >
              <div className="relative mb-md">
                <Avatar className="w-20 h-20 rounded-full object-cover border-0!">
                  {person?.avatar ? (
                    <AvatarImage src={person.avatar} alt="avatar" />
                  ) : (
                    <div className="border-0 rounded-full w-full h-full flex items-center justify-center">
                      <span className="font-bold text-on-surface">
                        {person.fullName?.[0]}
                      </span>
                    </div>
                  )}
                </Avatar>
                {onlineUsers.includes(person._id) && (
                  <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
                )}
              </div>
              <h4 className="font-title-md text-title-md text-primary mb-xs w-full truncate">
                {person?.fullName}
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-md px-sm line-clamp-3">
                {person?.bio || "No bio available."}
              </p>
              <div className="flex gap-sm w-full">
                <Button
                  size="lg"
                  className="flex-1 bg-primary text-white rounded-lg font-title-md hover:bg-primary/90 transition-all cursor-pointer"
                  onClick={() => navigate(`/messages/${person._id}`)}
                >
                  Message
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default FavoriteContact;
