import { Grid2X2, List, MessageSquareMore, Star, Users } from "lucide-react";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { formatLastLogin } from "../utils/helper";
import { useNavigate } from "react-router-dom";

const AllContact = ({
  groupedContacts,
  handleAddFavorite,
  // onlineUsers, // Available for future use to show online status
}: {
  groupedContacts: any[];
  handleAddFavorite: any;
  onlineUsers: string[];
}) => {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="all-heading">
      <div className="flex flex-wrap justify-between items-center gap-sm mb-md">
        <div className="flex items-center gap-sm">
          <Users className="text-secondary" />
          <h3
            className="font-title-md text-title-md text-on-surface"
            id="all-heading"
          >
            All Contacts
          </h3>
        </div>
        <div className="flex gap-xs bg-surface-container-high p-0.5 rounded-lg">
          <button className="px-md py-xs rounded-md shadow-sm text-primary font-bold">
            <List size={20} />
          </button>
          <button className="px-md py-xs rounded-md text-on-surface-variant hover:bg-white/50">
            <Grid2X2 size={20} />
          </button>
        </div>
      </div>
      <div className="space-y-sm">
        {groupedContacts.length === 0 ? (
          <div className="p-md text-body-sm text-on-surface-variant">
            No contacts yet.
          </div>
        ) : (
          groupedContacts.map((group) => (
            <div key={group.letter}>
              <div className="sticky top-16 bg-background/80 backdrop-blur-md py-sm z-30 font-label-md text-primary px-sm">
                {group.letter}
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-md">
                {group.contacts.map((person: any) => (
                  <div
                    key={person._id}
                    className="glass-card flex min-w-0 items-center gap-sm sm:gap-md p-md rounded-xl"
                  >
                    <Avatar className="w-14 h-14 rounded-full object-cover border-0!">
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
                    <div className="min-w-0 flex-1">
                      <h5 className="font-title-md text-title-md text-on-surface truncate">
                        {person?.fullName}
                      </h5>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {formatLastLogin(person?.lastLogin)}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-xs">
                      <Button
                        onClick={() => navigate(`/messages/${person._id}`)}
                        className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20"
                      >
                        <MessageSquareMore />
                      </Button>
                      <Button
                        onClick={() => handleAddFavorite(person._id)}
                        className={`p-base rounded-full border transition-all ${person.isFavorite ? "bg-yellow-100! text-yellow-900 border-yellow-300 hover:bg-yellow-200" : "bg-secondary-container/10! text-secondary hover:bg-secondary-container/20"}`}
                      >
                        <Star />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default AllContact;
