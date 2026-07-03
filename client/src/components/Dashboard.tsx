import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useUser } from "./context/UserContext";
import { useSocketContext } from "./context/SocketContext";
import { useEffect, useMemo, useState } from "react";
import api from "@/api/axiosConfig";
import { Avatar, AvatarImage } from "./ui/avatar";
import {
  MessageSquareTextIcon,
  Settings,
  Users,
  Compass,
} from "lucide-react";
import { Spinner } from "./ui/spinner";

const Dashboard = () => {
  const { user } = useUser();
  const { onlineUsers } = useSocketContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [contacts, setContacts] = useState<any[]>([]);
  const [recentChats, setRecentChats] = useState<any[]>([]);

  const onlineCount = contacts.filter((c) =>
    onlineUsers.includes(c._id),
  ).length;
  const fetchContacts = async () => {
    if (!user?._id) return;

    try {
      setLoading(true);
      const res = await api.get("/users");
      const allUsers = res.data || [];
      const currentUser = allUsers.find((item: any) => item._id === user._id);
      const contactIds = Array.isArray(currentUser?.contacts)
        ? currentUser.contacts
            .map((c: any) => {
              if (typeof c === "string") return c;
              if (c && typeof c === "object")
                return c.contactId || c.id || c._id;
              return null;
            })
            .filter(Boolean)
        : [];

      const matchedContacts = allUsers.filter((item: any) =>
        contactIds.includes(item._id),
      );

      setContacts(matchedContacts);
    } catch (error) {
      console.error("Failed to load contacts:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentChats = async (contactList: any[]) => {
    if (!user?._id || contactList.length === 0) {
      setRecentChats([]);
      return;
    }

    try {
      const chatData = await Promise.all(
        contactList.map(async (contact) => {
          const res = await api.get(
            `/messages/conversation?user1=${user._id}&user2=${contact._id}`,
          );
          const conversation = res.data || [];
          const lastMessage = conversation.slice(-1)[0];
          return { ...contact, lastMessage };
        }),
      );

      const sorted = chatData
        .filter((chat) => chat.lastMessage)
        .sort(
          (a, b) =>
            new Date(b.lastMessage.createdAt).getTime() -
            new Date(a.lastMessage.createdAt).getTime(),
        )
        .slice(0, 3);

      setRecentChats(sorted);
    } catch (error) {
      console.error("Failed to load recent chats:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [user?._id]);

  useEffect(() => {
    fetchRecentChats(contacts);
  }, [contacts, user?._id]);

  const conversationList = useMemo(() => recentChats, [recentChats]);
  return (
    <div className="h-full overflow-y-auto p-md sm:p-lg lg:p-xl space-y-lg lg:space-y-xl max-w-full mx-auto">
      <div className="glass-panel p-lg sm:p-xl rounded-xl shadow-[0_4px_20px_rgba(0,102,255,0.05)] flex flex-col justify-between overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary mb-sm capitalize wrap-break-word">
            Welcome, {user?.fullName}
          </h2>
          <p className="font-body-md text-body-sm sm:text-body-md text-on-surface-variant max-w">
            It's great day to start chatting{" "}
            <span className="font-bold text-primary">5 unread messages</span>{" "}
            from 3 different conversations.
          </p>
          <div className="mt-lg flex flex-col gap-sm sm:flex-row sm:gap-md">
            <Button
              onClick={() => navigate("/messages")}
              size="lg"
              className="rounded-lg font-title-md bg-primary text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              View All
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg font-title-md border-primary text-primary hover:bg-primary/5 transition-all cursor-pointer"
            >
              Schedule
            </Button>
          </div>
        </div>
      </div>

      {/* Grid Layout for Activity & Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        <section className="lg:col-span-8 space-y-md">
          <div className="flex items-center justify-between px-xs">
            <h3 className="font-title-md text-title-md text-on-surface">
              Recent
            </h3>
            <Button
              className="text-primary bg-transparent! font-label-md"
              onClick={() => navigate("/messages")}
            >
              View history
            </Button>
          </div>
          <div className="space-y-sm">
            {loading ? (
              <div className="flex justify-center items-center py-lg">
                <Spinner className="size-6" />
              </div>
            ) : conversationList.length === 0 ? (
              <div className="p-md text-body-sm text-on-surface-variant">
                No conversations yet.
              </div>
            ) : (
              conversationList.map((person) => (
                <div
                  key={person._id}
                  onClick={() => navigate(`/messages/${person._id}`)}
                  className="glass-panel p-md rounded-xl flex items-center gap-md cursor-pointer group min-w-0"
                >
                  <Avatar className="w-10 h-10 border-0!">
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
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center gap-sm mb-xs">
                      <h4 className="font-title-md text-primary transition-colors truncate">
                        {person?.fullName || "Unknown User"}
                      </h4>
                      {person.lastMessage?.createdAt && (
                        <span className="font-label-md text-outline shrink-0">
                          {new Date(
                            person.lastMessage.createdAt,
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      )}
                    </div>
                    <p className="font-body-sm text-on-surface-variant truncate">
                      {person.lastMessage?.content ?? "No messages yet"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
        {/* Section 3: Active Contacts */}
        <section className="lg:col-span-4 space-y-md">
          <div className="flex items-center justify-between px-xs">
            <h3 className="font-title-md text-title-md text-on-surface">
              Online ({onlineCount})
            </h3>
          </div>
          <div className="glass-panel p-md rounded-xl divide-y divide-outline-variant/10">
            {onlineCount === 0 ? (
              <p className="font-body-sm text-on-surface-variant text-center py-sm">
                No online contacts
              </p>
            ) : (
              contacts
                .filter((c) => onlineUsers.includes(c._id))
                .map((person) => (
                  <div
                    key={person._id}
                    className="flex min-w-0 items-center gap-md py-sm hover:bg-primary/5 rounded-lg transition-colors px-sm cursor-pointer"
                  >
                    <div className="relative">
                      <Avatar className="w-10 h-10 border-0!">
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
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <span className="font-body-md text-on-surface truncate">
                      {person.fullName}
                    </span>
                  </div>
                ))
            )}
            <Button className="w-full bg-transparent! text-center py-sm text-primary font-label-md mt-sm transition-all">
              View more
            </Button>
          </div>
        </section>
      </div>
      {/*  Quick Actions  */}
      <section className="space-y-md">
        <h3 className="font-title-md text-title-md text-on-surface px-xs">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
          <div
            onClick={() => navigate("/messages")}
            className="cursor-pointer glass-panel p-md sm:p-lg rounded-xl flex flex-col items-center gap-sm transition-all group shadow-sm min-w-0"
          >
            <MessageSquareTextIcon />
            <span className="font-title-md text-sm text-center">New Chat</span>
          </div>
          <div
            onClick={() => navigate("/contacts")}
            className="cursor-pointer glass-panel p-md sm:p-lg rounded-xl flex flex-col items-center gap-sm transition-all group shadow-sm min-w-0"
          >
            <Users />
            <span className="font-title-md text-sm text-center">Contacts</span>
          </div>
          <div
            onClick={() => navigate("/discovers")}
            className="cursor-pointer glass-panel p-md sm:p-lg rounded-xl flex flex-col items-center gap-sm transition-all group shadow-sm min-w-0"
          >
            <Compass />
            <span className="font-title-md text-sm text-center">Discovers</span>
          </div>
          <div
            onClick={() => navigate("/settings")}
            className="cursor-pointer glass-panel p-md sm:p-lg rounded-xl flex flex-col items-center gap-sm transition-all group shadow-sm min-w-0"
          >
            <Settings />
            <span className="font-title-md text-sm text-center">Settings</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
