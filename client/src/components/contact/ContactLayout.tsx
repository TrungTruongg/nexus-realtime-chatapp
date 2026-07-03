import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import api from "@/api/axiosConfig";
import { useUser } from "../context/UserContext";
import { useSocketContext } from "../context/SocketContext";
import FavoriteContact from "./FavoriteContact";
import AllContact from "./AllContact";

const ContactLayout = () => {
  const { user } = useUser();
  const { onlineUsers } = useSocketContext();
  const [contactDetails, setContactDetails] = useState<any[]>([]);

  const fetchContactDetails = async () => {
    if (!user?._id) return;

    try {
      const res = await api.get("/users");
      const allUsers = res.data || [];
      const currentUser = allUsers.find(
        (person: any) => person._id === user._id,
      );
      const contactMap = new Map<string, { isFavorite?: boolean }>();
      if (Array.isArray(currentUser?.contacts)) {
        currentUser.contacts.forEach((c: any) => {
          if (typeof c === "string") {
            contactMap.set(c, { isFavorite: false });
          } else if (c && typeof c === "object") {
            const cid = c.contactId || c.id || c._id;
            if (cid) {
              contactMap.set(cid.toString(), {
                isFavorite: Boolean(c.isFavorite),
              });
            }
          }
        });
      }

      const matchedContacts = allUsers
        .filter((person: any) => contactMap.has(person._id))
        .map((person: any) => ({
          ...person,
          isFavorite: contactMap.get(person._id)?.isFavorite ?? false,
        }));

      setContactDetails(matchedContacts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchContactDetails();
  }, [user?._id, user?.contacts]);

  const handleAddFavorite = async (contactId: string) => {
    if (!user?._id) return;

    try {
      const res = await api.post(`/users/${user._id}/favorites`, { contactId });
      if (res.data?.success) {
        toast.success(res.data.message || "Added to favorites");
      }

      fetchContactDetails();
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to add favorite");
    }
  };

  const favContacts = contactDetails.filter((person) => person.isFavorite);

  const groupedContacts = useMemo(() => {
    const groups: Record<string, any[]> = {};
    contactDetails.forEach((person) => {
      const letter = person.fullName?.[0]?.toUpperCase() || "#";
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(person);
    });

    return Object.keys(groups)
      .sort()
      .map((letter) => ({ letter, contacts: groups[letter] }));
  }, [contactDetails]);

  return (
    <div className="h-full overflow-y-auto p-md sm:p-lg lg:p-xl space-y-lg lg:space-y-xl max-w-full mx-auto">
      <FavoriteContact favContacts={favContacts} onlineUsers={onlineUsers} />
      {/* <section aria-labelledby="recent-heading">
        <div className="flex items-center gap-sm mb-md">
          <Clock className="text-secondary" />
          <h3
            className="font-title-md text-title-md text-on-surface"
            id="recent-heading"
          >
            Recent
          </h3>
        </div>
        <div className="glass-card rounded-xl overflow-hidden border border-white/20">
          <div className="divide-y divide-white/20">
            {contactDetails.length === 0 ? (
              <div className="p-md text-body-sm text-on-surface-variant">
                No contacts yet.
              </div>
            ) : (
              contactDetails.map((person) => (
                <div
                  key={person._id}
                  className="flex items-center gap-md p-md hover:bg-surface-container-low transition-colors group"
                >
                  <Avatar className="w-12 h-12 rounded-full object-cover border-0!">
                    {person?.avatar ? (
                      <AvatarImage src={person.avatar} alt="avatar" />
                    ) : (
                      <div className="bg-[#f5f5f5] border-0 rounded-full w-full h-full flex items-center justify-center">
                        <UserRound size={16} />
                      </div>
                    )}
                  </Avatar>
                  <div className="flex-1">
                    <h5 className="font-title-md text-title-md text-on-surface">
                      {person?.fullName}
                    </h5>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {formatLastLogin(person?.lastLogin)}
                    </p>
                  </div>
                  <div className="flex items-center gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      title="Message"
                      onClick={() => navigate(`/messages/${person._id}`)}
                      className="p-base rounded-full bg-secondary-container/10 text-secondary hover:bg-secondary-container/20"
                    >
                      <MessageSquareMore />
                    </Button>
                    <Button
                      title={
                        person.isFavorite ? "Favorited" : "Add to Favorites"
                      }
                      onClick={() => handleAddFavorite(person._id)}
                      className={`p-base rounded-full border transition-all ${person.isFavorite ? "bg-yellow-100! text-yellow-900 border-yellow-300 hover:bg-yellow-200" : "bg-secondary-container/10! text-secondary hover:bg-secondary-container/20"}`}
                    >
                      <Star />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section> */}

      <AllContact groupedContacts={groupedContacts} handleAddFavorite={handleAddFavorite} onlineUsers={onlineUsers} />
    </div>
  );
};

export default ContactLayout;
