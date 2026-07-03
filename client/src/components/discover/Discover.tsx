import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { UserPlus, Send, MoreHorizontal, Search, X } from "lucide-react";
import { Input } from "../ui/input";
import { useEffect, useState } from "react";
import CoverImage from "@/assets/cover-image.png";
import api from "@/api/axiosConfig";
import { toast } from "sonner";
import { useUser } from "../context/UserContext";
import { useSocketContext } from "../context/SocketContext";
import { createNotification } from "../utils/createNotification";

const Discover = () => {
  const { user } = useUser();
  const { onlineUsers } = useSocketContext();
  const [suggestUser, setSuggestUser] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "name" | "email">("all");
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      const users = (res.data || []).filter(
        (person: any) => person._id !== user?._id,
      );
      setSuggestUser(users);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [user?._id]);

  const visibleUsers = suggestUser.filter((person) => person._id !== user?._id);

  const contactIds = new Set<string>(
    Array.isArray(user?.contacts)
      ? user.contacts
          .map((item: any) => {
            if (typeof item === "string") return item;
            return item?.contactId || item?.id || item?._id;
          })
          .filter(Boolean)
      : [],
  );

  const recommendedUsers = visibleUsers.filter(
    (person) => !contactIds.has(person._id),
  );

  const filteredUsers = visibleUsers.filter((person) => {
    if (!searchTerm.trim()) return true;
    const keyword = searchTerm.toLowerCase();

    if (filterType === "name") {
      return person.fullName?.toLowerCase().includes(keyword);
    }
    if (filterType === "email") {
      return person.email?.toLowerCase().includes(keyword);
    }

    return (
      person.fullName?.toLowerCase().includes(keyword) ||
      person.email?.toLowerCase().includes(keyword)
    );
  });

  const handleAddFriend = async (friendId: string) => {
    if (!user?._id) {
      toast.error("Please log in to send a friend request.");
      return;
    }

    try {
      const res = await api.post("/users/friends/request", {
        senderId: user._id,
        recipientId: friendId,
      });

      if (res.data?.success) {
        toast.success(res.data.message || "Friend request sent!");
        await createNotification({
          userId: friendId,
          type: "friend-request",
          title: "Friend Request",
          description: "has sent you a friend request",
          createdBy: user._id,
        });
      } else {
        toast.error(res.data?.message || "Failed to send friend request.");
      }
    } catch (error) {
      console.error("Error sending friend request:", error);
      toast.error("Failed to send friend request.");
    }
  };

  return (
    <div className="flex h-full min-w-0 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
      <main className="min-w-0 flex-1 p-md sm:p-lg space-y-lg bg-background/50 lg:overflow-y-auto">
        {/* Search Interface */}
        <section className="space-y-md">
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
              <Search size={20} />
            </span>
            <Input
              className="w-full h-14 pl-12 pr-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-body-md kinetic-shadow transition-all"
              placeholder="Search people by name, email,..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-sm overflow-x-auto pb-xs no-scrollbar">
            <span className="shrink-0 font-label-md text-label-md text-on-surface-variant mr-xs uppercase">
              Lọc theo:
            </span>

            <Button
              size="sm"
              onClick={() => setFilterType("all")}
              className={`px-md rounded-full font-label-md ${
                filterType === "all"
                  ? "bg-primary text-on-primary!"
                  : "bg-surface-container-highest! text-on-surface-variant!"
              }`}
            >
              Tất cả
            </Button>
            <Button
              size="sm"
              onClick={() => setFilterType("name")}
              className={`px-md rounded-full font-label-md ${
                filterType === "name"
                  ? "bg-primary text-on-primary!"
                  : "bg-surface-container-highest! text-on-surface-variant!"
              }`}
            >
              Tên
            </Button>
            <Button
              size="sm"
              onClick={() => setFilterType("email")}
              className={`px-md rounded-full font-label-md ${
                filterType === "email"
                  ? "bg-primary text-on-primary!"
                  : "bg-surface-container-highest! text-on-surface-variant!"
              }`}
            >
              Email
            </Button>
            {/* <Button
              size="sm"
              className="px-md bg-surface-container-highest text-on-surface-variant rounded-full font-label-md text-label-md hover:bg-surface-container transition-colors"
            >
              ID Người dùng
            </Button> */}
          </div>
        </section>
        {/* Search Results Section */}
        {searchTerm.trim() && (
          <section className="space-y-md">
            <div className="flex justify-between items-center">
              <h3 className="font-title-md text-title-md text-on-surface">
                Search results
              </h3>
              <span className="text-primary font-label-md text-label-md">
                {filteredUsers.length} results
              </span>
            </div>
            <div className="grid grid-cols-1 gap-md">
              {filteredUsers.length === 0 ? (
                <p className="text-body-sm text-on-surface-variant text-center py-lg">
                  No result found.
                </p>
              ) : (
                filteredUsers.map((person: any) => (
                  <div
                    key={person._id}
                    className="glass-panel p-md rounded-xl flex flex-col gap-md sm:flex-row sm:items-center sm:justify-between hover:border-primary/40 transition-all cursor-pointer group active:scale-[0.99] kinetic-shadow min-w-0"
                    onClick={() => setSelectedUser(person)}
                  >
                    <div className="flex min-w-0 items-center gap-md">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback>{person.fullName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                          {person.fullName}
                        </h4>
                        <p className="text-body-sm text-on-surface-variant truncate">
                          {person.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex w-full gap-xs sm:w-auto">
                      <Button
                        size="sm"
                        className="w-full px-md bg-primary text-white! rounded-lg font-label-md text-label-md sm:w-auto"
                        onClick={() => setSelectedUser(person)}
                      >
                        Detail
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}
        {/* Recommended People Section */}
        <section className="space-y-md pt-md">
          <h3 className="font-title-md text-title-md text-on-surface">
            Suggest contacts
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-md">
            {recommendedUsers.map((person: any) => (
              <div
                key={person._id}
                onClick={() => setSelectedUser(person)}
                className="cursor-pointer bg-surface-container-low p-md sm:p-lg rounded-2xl border border-white/40 flex flex-col items-center text-center space-y-sm kinetic-shadow min-w-0"
              >
                <Avatar className="w-16 h-16 mb-xs">
                  <AvatarImage src={person.avatar} />
                  <AvatarFallback>{person.fullName[0]}</AvatarFallback>
                </Avatar>
                <h4 className="font-title-md text-title-md w-full truncate">
                  {person.fullName}
                </h4>
                <p className="text-label-md text-on-surface-variant">
                  {person.mutualFriends} mutual friend
                </p>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddFriend(person._id);
                  }}
                  className="mt-md py-sm bg-secondary-container text-on-secondary-container! rounded-xl font-label-md text-label-md hover:bg-secondary-container! transition-all"
                >
                  Add friend
                </Button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* PROFILE PREVIEW */}
      {selectedUser && (
        <aside className="fixed inset-0 z-50 overflow-y-auto bg-surface shadow-xl lg:static lg:block lg:h-full lg:w-95 lg:shrink-0 lg:border-l lg:border-white/20">
          <div className="relative h-48 w-full bg-primary/10 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/40"></div>

            <img
              className="w-full h-full object-cover"
              src={
                selectedUser.coverImage ? selectedUser.coverImage : CoverImage
              }
              alt="cover"
            />

            <div className="absolute top-4 right-4 flex gap-2">
              <button
                //   onClick={() => setSelectedUser(null)}
                className="p-sm bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
              >
                <MoreHorizontal />
              </button>
              <button
                onClick={() => setSelectedUser(null)}
                className=" p-sm bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
              >
                <X />
              </button>
            </div>
          </div>
          <div className="px-lg pb-xl -mt-14 relative z-10 text-center flex flex-col items-center">
            <div className="relative p-1 rounded-full kinetic-shadow">
              <Avatar className="w-28 h-28 border-2 bg-surface border-white">
                <AvatarImage src={selectedUser.avatar} />
                <AvatarFallback>{selectedUser.fullName?.[0]}</AvatarFallback>
              </Avatar>
              {onlineUsers.includes(selectedUser._id) && (
                <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div className="mt-md space-y-xs">
              <h2 className="font-headline-lg text-headline-lg-mobile text-on-surface">
                {selectedUser.fullName}
              </h2>
              <p className="text-body-sm text-primary font-medium">
                @{selectedUser.username || selectedUser.email?.split("@")[0]}
                {selectedUser.title && ` • ${selectedUser.title}`}
              </p>
            </div>

            <div className="w-full mt-lg grid grid-cols-2 gap-sm">
              <button className="flex flex-col items-center py-md bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors">
                <span className="font-title-md text-title-md">
                  {selectedUser.contacts?.length ?? 0}
                </span>
                <span className="text-label-md text-on-surface-variant uppercase">
                  Friends
                </span>
              </button>
              <button className="flex flex-col items-center py-md bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors">
                <span className="font-title-md text-title-md">
                  {selectedUser.contacts?.filter((contact: any) => contact.isMutual).length ?? 0}
                </span>
                <span className="text-label-md text-on-surface-variant uppercase">
                  Mutual Friends
                </span>
              </button>
            </div>

            <div className="w-full mt-lg text-left space-y-lg">
              <div className="space-y-sm">
                <h3 className="font-label-md text-label-md text-on-surface-variant uppercase">
                  Bio
                </h3>
                <p className="text-body-md text-on-surface leading-relaxed">
                  {selectedUser.bio || "User has not updated their bio."}
                </p>
              </div>

              {selectedUser.email && (
                <div className="space-y-sm">
                  <h3 className="font-label-md text-label-md text-on-surface-variant uppercase">
                    Email
                  </h3>
                  <p className="text-body-md text-on-surface">
                    {selectedUser.email}
                  </p>
                </div>
              )}
            </div>

            <div className="w-full mt-xl space-y-md">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddFriend(selectedUser._id);
                }}
                size="lg"
                className="w-full py-md bg-primary text-on-primary! rounded-2xl font-title-md text-title-md kinetic-shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-md"
              >
                <UserPlus size={18} />
                Add Friend
              </Button>
              <Button size="lg" className="w-full py-md border bg-surface-container/10 border-outline-variant text-primary rounded-2xl font-title-md text-title-md kinetic-shadow hover:bg-surface-container-low active:scale-95 transition-all flex items-center justify-center gap-md">
                <Send size={18} />
                Send Message
              </Button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};

export default Discover;
