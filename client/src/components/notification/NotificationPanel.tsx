import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { useUser } from "../context/UserContext";
import api from "@/api/axiosConfig";
import { toast } from "sonner";

function NotificationPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "message" | "system">(
    "all",
  );
  const { user } = useUser();
  const panelRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    if (!user?._id) return;
    setLoading(true);
    try {
      const [resNotif, resUser] = await Promise.all([
        api.get("/notifications"),
        api.get("/users"),
      ]);

      const all = resNotif.data || [];
      const filtered = all
        .filter((n: any) =>
          Array.isArray(n.userId)
            ? n.userId.includes(user._id)
            : n.userId === user._id,
        )
        .sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );

      setNotifications(filtered);
      setUsers(resUser.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && user?._id) fetchNotifications();
  }, [open, user?._id]);

  // Đóng khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const getTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return "just now";
    if (m < 60) return `${m} minutes ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hours ago`;
    const d = Math.floor(h / 24);
    if (d < 7) return `${d} days ago`;
    return "Yesterday";
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, status: "read" })));
  };

  const handleDeleteAll = async () => {
    for (const n of notifications) {
      try {
        await api.delete(`/notifications/delete/${n._id}`);
      } catch {}
    }
    setNotifications([]);
  };

  const handleAcceptFriendRequest = async (notification: any) => {
    if (!user?._id || !notification.createdBy) return;

    try {
      const res = await api.post("/users/friends/accept", {
        senderId: notification.createdBy,
        recipientId: user._id,
      });

      if (res.data?.success) {
        try {
          await api.delete(`/notifications/delete/${notification._id}`);
        } catch (deleteError) {
          console.error("Error deleting accepted notification:", deleteError);
        }

        toast.success("You are now friends!");
        setNotifications((prev) =>
          prev.filter((item) => item._id !== notification._id),
        );
      } else {
        toast.error(res.data?.message || "Failed to accept friend request.");
      }
    } catch (error) {
      console.error("Error accepting friend request:", error);
      toast.error("Failed to accept friend request.");
    }
  };

  const handleDeclineFriendRequest = async (notification: any) => {
    try {
      await api.delete(`/notifications/delete/${notification._id}`);
      setNotifications((prev) => prev.filter((item) => item._id !== notification._id));
    } catch (error) {
      console.error("Error declining friend request:", error);
      toast.error("Failed to decline request.");
    }
  };

  const filteredNotifs = notifications.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "message") return n.type === "message";
    if (activeTab === "system") return n.type === "system";
    return true;
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/5 transition-opacity duration-300">
      <div
        ref={panelRef}
        className="absolute right-md top-xl w-full max-w-105 kinetic-shadow rounded-3xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 origin-top-right"
      >
        <div className="bg-white flex flex-col max-h-217.5">
          {/* Header */}
          <div className="p-lg border-b border-white/20 flex justify-between items-center bg-white/40">
            <h2 className="font-title-md text-title-md text-on-surface">
              Notifications
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllRead}
              className="font-label-md text-label-md text-primary hover:underline p-0 h-auto"
            >
              Mark all as read
            </Button>
          </div>

          {/* Tabs */}
          <div className="px-lg pt-md flex gap-md border-b border-white/10 bg-white/20">
            {[
              { key: "all", label: "All" },
              { key: "message", label: "Messages" },
              { key: "system", label: "System" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`pb-sm font-label-md text-label-md border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "text-primary border-primary"
                    : "text-on-surface-variant border-transparent hover:text-on-surface"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Notification List */}
          <div className="overflow-y-auto flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-xl text-on-surface-variant text-body-sm">
                Loading...
              </div>
            ) : filteredNotifs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-xl text-on-surface-variant text-body-sm gap-sm">
                <span className="material-symbols-outlined text-4xl opacity-40">
                  notifications_off
                </span>
                No notifications available
              </div>
            ) : (
              filteredNotifs.map((notif) => {
                const sender = users.find((u) => u._id === notif.createdBy);
                const isUnread = notif.status === "new";

                return (
                  <div
                    key={notif._id}
                    className="p-lg flex gap-md hover:bg-white/40 transition-colors cursor-pointer relative border-b border-white/5 group"
                  >
                    {/* Unread indicator */}
                    {isUnread && (
                      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-primary rounded-full" />
                    )}

                    {/* Avatar */}
                    {(notif.type === "message" || notif.type === "friend-request") && sender ? (
                      <Avatar className="w-12 h-12 shrink-0 border-2 border-white shadow-sm">
                        <AvatarImage src={sender.avatar} />
                        <AvatarFallback>{sender.fullName?.[0]}</AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-primary">
                          {notif.type === "system"
                            ? "person_add"
                            : "update"}
                        </span>
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-0.5">
                        <span className="font-title-md text-[15px] text-on-surface">
                          {sender?.fullName || notif.title}
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          {getTimeAgo(notif.createdAt)}
                        </span>
                      </div>
                      <p className="text-body-sm text-on-surface-variant line-clamp-1">
                        {notif.description}
                      </p>

                      {/* Badge type */}
                      {isUnread && (
                        <div className="mt-xs flex items-center gap-xs">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-[10px] font-bold text-primary uppercase">
                            {notif.type === "message"
                              ? "New Message"
                              : notif.type === "friend-request"
                                ? "Friend Request"
                                : "System"}
                          </span>
                        </div>
                      )}

                      {/* Friend request actions */}
                      {notif.type === "friend-request" && (
                        <div className="flex gap-sm mt-md">
                          <Button
                            size="sm"
                            onClick={() => handleAcceptFriendRequest(notif)}
                            className="flex-1 bg-primary! text-on-primary! rounded-lg font-label-md text-label-md shadow-sm active:scale-95!"
                          >
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleDeclineFriendRequest(notif)}
                            className="flex-1 bg-surface-container! rounded-lg font-label-md text-label-md active:scale-95!"
                          >
                            Decline
                          </Button>
                        </div>
                      )}

                      {/* System action */}
                      {notif.type === "system" && (
                        <button className="mt-sm text-primary font-label-md text-label-md hover:underline flex items-center gap-xs">
                          Learn more
                          <span className="material-symbols-outlined text-[14px]">
                            arrow_forward
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <button
            onClick={handleDeleteAll}
            className="p-lg text-center font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors bg-white/40 border-t border-white/20"
          >
            Delete All Notifications
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationPanel;
