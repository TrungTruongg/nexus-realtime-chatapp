import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
  useState,
} from "react";
import { useSocket } from "@/hooks/useSocket";
import { useUser } from "./UserContext";

interface SocketContextType {
  socket: any;
  isConnected: boolean;
  onlineUsers: string[];
}

const SocketContext = createContext<SocketContextType | null>(null);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { socket, isConnected } = useSocket();
  const { user } = useUser();
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);

  useEffect(() => {
    if (socket && isConnected && user?._id)
      socket.emit("user:online", user._id);
  }, [socket, isConnected, user?._id]);

  useEffect(() => {
    if (socket && isConnected) {
      // Listen for online users list
      socket.on("users:online", (users: string[]) => {
        setOnlineUsers(users);
      });

      return () => {
        if (socket) {
          socket.off("users:online");
        }
      };
    }
  }, [socket, isConnected]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocketContext must be used within SocketProvider");
  }
  return context;
};
