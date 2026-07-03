import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SendHorizonal } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import api from "@/api/axiosConfig";
import { useUser } from "./context/UserContext";
import { Textarea } from "./ui/textarea";
import { useSocketContext } from "./context/SocketContext";

const Message = () => {
  const { contactId } = useParams<{ contactId: string }>();
  const { user } = useUser();
  const navigate = useNavigate();
  const { socket, isConnected, onlineUsers } = useSocketContext();
  const [contacts, setContacts] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [lastMessages, setLastMessages] = useState<Record<string, any>>({});
  const [messageDraft, setMessageDraft] = useState("");
  // const [isTyping, setIsTyping] = useState(false); // For typing indicator UI
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeContact = useMemo(
    () => contacts.find((person) => person._id === contactId) || null,
    [contacts, contactId],
  );

  const fetchContacts = async () => {
    if (!user?._id) return;

    try {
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
      console.error("Failed to load contacts for chat:", error);
    }
  };

  const fetchMessages = async (selectedContactId: string) => {
    if (!user?._id || !selectedContactId) return;

    try {
      const res = await api.get(
        `/messages/conversation?user1=${user._id}&user2=${selectedContactId}`,
      );
      setMessages(res.data || []);
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  const fetchAllLastMessages = async (contactList: any[]) => {
    if (!user?._id) return;
    const results: Record<string, any> = {};

    await Promise.all(
      contactList.map(async (person) => {
        try {
          const res = await api.get(
            `/messages/conversation?user1=${user._id}&user2=${person._id}`,
          );
          const msgs = res.data || [];
          results[person._id] = msgs[msgs.length - 1] ?? null;
        } catch {}
      }),
    );

    setLastMessages(results);
  };

  const sendMessage = async () => {
    if (!user?._id || !contactId || !messageDraft.trim()) return;

    try {
      const res = await api.post("/messages/send", {
        senderId: user._id,
        recipientId: contactId,
        content: messageDraft.trim(),
      });

      const newMessage = res.data.message;

      setMessages((prev) => [...prev, newMessage]);
      setMessageDraft("");

      if (socket && isConnected) {
        socket.emit("message:send", {
          senderId: user._id,
          recipientId: contactId,
          message: newMessage,
        });
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [user?._id]);

  useEffect(() => {
    if (contacts.length > 0) {
      fetchAllLastMessages(contacts);
    }
  }, [contacts]);

  useEffect(() => {
    if (contacts.length === 0) return;
    if (!contactId) {
      navigate(`/messages/${contacts[0]._id}`, { replace: true });
      return;
    }
    setMessages([]);
    fetchMessages(contactId);

    if (socket && isConnected) {
      socket.on("message:receive", (data: any) => {
        if (data.senderId === contactId) {
          setMessages((prev) => {
            const exists = prev.some((msg) => msg._id === data._id);
            if (exists) return prev;
            return [...prev, data];
          });
        }
      });

      socket.on("typing:indicator", (data: any) => {
        if (data.senderId === contactId) {
          // setIsTyping(true); // Implement UI for typing indicator
        }
      });

      socket.on("typing:stop", (data: any) => {
        if (data.senderId === contactId) {
          // setIsTyping(false);
        }
      });
    }

    return () => {
      if (socket) {
        socket.off("message:receive");
        socket.off("typing:indicator");
        socket.off("typing:stop");
      }
    };
  }, [contacts, contactId, navigate, socket, isConnected]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.on("message:receive", (data: any) => {
      setLastMessages((prev) => ({
        ...prev,
        [data.senderId]: data,
      }));

      if (data.senderId === contactId) {
        setMessages((prev) => {
          const exists = prev.some((msg) => msg._id === data._id);
          if (exists) return prev;
          return [...prev, data];
        });
      }
    });

    return () => {
      socket.off("message:receive");
    };
  }, [socket, isConnected, contactId]);

  const conversationList = useMemo(() => {
    return contacts.map((person) => ({
      ...person,
      lastMessage: lastMessages[person._id] ?? null,
    }));
  }, [contacts, lastMessages]);
  return (
    <div className="flex h-full min-h-[calc(100dvh-8.5rem)] w-full flex-col overflow-hidden lg:min-h-0 lg:flex-row">
      {/* Conversation List */}
      <aside className="glass-panel z-40 flex max-h-72 w-full shrink-0 flex-col border-b border-white/10 lg:h-full lg:max-h-none lg:w-88 lg:border-b-0 lg:border-r">
        <div className="p-md sm:p-lg flex-1 overflow-y-auto custom-scrollbar space-y-xs">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-title-md text-title-md text-on-surface">
              Conversations
            </h3>
            <p className="text-body-sm text-on-surface-variant">
              {conversationList.length} chats
            </p>
          </div>

          {conversationList.length === 0 ? (
            <div className="p-md text-body-sm text-on-surface-variant">
              No conversations yet.
            </div>
          ) : (
            conversationList.map((person) => {
              const isActive = person._id === contactId;
              const lastMessage = person.lastMessage;

              return (
                <button
                  type="button"
                  key={person._id}
                  onClick={() => navigate(`/messages/${person._id}`)}
                  className={`w-full min-w-0 text-left p-md rounded-2xl transition-all flex items-center gap-md ${isActive ? "bg-primary/10 border border-primary" : "hover:bg-surface-container-high"}`}
                >
                  <div className="relative">
                    <Avatar className="w-14 h-14 border-0!">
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
                    <span
                      className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                        onlineUsers.includes(person._id)
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}
                    ></span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <span className="font-title-sm text-title-sm truncate">
                        {person.fullName}
                      </span>
                      {lastMessage?.createdAt && (
                        <span className="text-[11px] text-on-surface-variant">
                          {new Date(lastMessage.createdAt).toLocaleTimeString(
                            [],
                            { hour: "2-digit", minute: "2-digit" },
                          )}
                        </span>
                      )}
                    </div>
                    <p className="text-body-sm text-on-surface-variant line-clamp-2">
                      {lastMessage?.content ?? "No messages yet"}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>
      {/* Active Chat Window */}
      <main className="flex-1 flex min-h-0 flex-col h-full relative">
        <header className="min-h-16 w-full sticky top-0 bg-surface/70 backdrop-blur-xl border-b border-white/20 shadow-sm flex justify-between items-center gap-sm px-md sm:px-lg z-30">
          <div className="flex min-w-0 items-center gap-md">
            <div className="relative">
              <Avatar className="w-10 h-10 border-0!">
                {activeContact?.avatar ? (
                  <AvatarImage src={activeContact?.avatar} alt="avatar" />
                ) : (
                  <div className="border-0 rounded-full w-full h-full flex items-center justify-center">
                    <span className="font-bold text-on-surface">
                      {activeContact?.fullName?.[0]}
                    </span>
                  </div>
                )}
              </Avatar>
              <span
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${
                  onlineUsers.includes(contactId || "")
                    ? "bg-green-500"
                    : "bg-gray-400"
                }`}
              ></span>
            </div>
            <div className="min-w-0">
              <h2 className="font-title-md text-title-md text-primary font-bold truncate">
                {activeContact?.fullName ?? "Select a contact"}
              </h2>
              <p className="text-[10px] uppercase tracking-wider text-green-600 font-bold">
                {activeContact && onlineUsers.includes(contactId || "")
                  ? "Online"
                  : activeContact
                    ? "Offline"
                    : "No contact selected"}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-xs sm:gap-md text-on-surface-variant">
            <div className="hidden p-sm hover:text-primary cursor-pointer transition-all sm:block">
              <span className="material-symbols-outlined">videocam</span>
            </div>
            <div className="p-sm hover:text-primary cursor-pointer transition-all">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div className="p-sm hover:text-primary cursor-pointer transition-all">
              <span className="material-symbols-outlined">info</span>
            </div>
          </div>
        </header>
        {/* CHAT HISTORY */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-md sm:p-lg lg:p-xl space-y-md sm:space-y-lg flex flex-col">
          {messages.length === 0 ? (
            <div className="flex-1 grid place-items-center p-lg text-on-surface-variant">
              {activeContact
                ? "No messages yet. Start the conversation."
                : "Select a contact to start chatting."}
            </div>
          ) : (
            messages.map((msg) => {
              const isSender = msg.senderId === user?._id;

              return (
                <div
                  key={msg._id}
                  className={`flex ${isSender ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[75%] lg:max-w-[70%] flex flex-col ${isSender ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`${isSender ? "bg-primary-container text-white" : "text-on-surface border border-surface-variant"} p-3 rounded-2xl ${isSender ? "rounded-br-none" : "rounded-bl-none"} chat-shadow`}
                    >
                      <p className="font-body-md text-body-sm sm:text-body-md whitespace-pre-line wrap-break-word">
                        {msg.content}
                      </p>
                    </div>
                    <span
                      className={`font-label-md text-label-md text-outline mt-2 ${isSender ? "text-right" : "text-left"}`}
                    >
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {/* MESSAGE INPUT */}
        <div className="p-md sm:p-lg bg-surface/50 backdrop-blur-md">
          <div className="w-full mx-auto flex items-end gap-sm sm:gap-md bg-surface-container-low p-sm rounded-2xl border border-white/30 chat-shadow">
            {/* <button
              className="p-sm text-outline hover:text-primary transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <button
              className="p-sm text-outline hover:text-primary transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined">mood</span>
            </button> */}
            <Textarea
              value={messageDraft}
              onChange={(e) => setMessageDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={2}
              className="max-h-32 min-h-11 w-full resize-none px-md py-sm bg-surface-container-low border-none rounded-xl focus:ring-0! placeholder:text-outline font-body-sm text-body-sm"
              placeholder="Type a message..."
            />
            <Button
              type="button"
              size="icon"
              onClick={sendMessage}
              className="bg-primary hover:bg-primary/90 text-white rounded-xl transition-all cursor-pointer shadow-lg shadow-primary/20 flex shrink-0 items-center justify-center w-10 h-10"
            >
              <SendHorizonal />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Message;
