import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import useAuth from "./useAuth";

/**
 * Custom hook to manage Socket.IO connections and events
 */
export default function useSocket() {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Only connect if user is authenticated
    if (!user) return;

    // Create Socket.IO connection
    const socketInstance = io(
      import.meta.env.VITE_SOCKET_URL || "http://localhost:5000",
      {
        auth: {
          token: localStorage.getItem("token"),
        },
        autoConnect: true,
        reconnection: true,
        // allow polling first and then upgrade to websocket to avoid
        // 'WebSocket is closed before the connection is established' errors
        transports: ["polling", "websocket"],
        // small timeouts/retries
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      }
    );

    // Set up event handlers
    socketInstance.on("connect", () => {
      setIsConnected(true);
      console.log("Socket connected:", socketInstance.id);

      // Join room based on user role and id
      if (user) {
        socketInstance.emit("join", {
          userId: user.id,
          role: user.role,
        });
      }
    });

    socketInstance.on("disconnect", () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    });

    socketInstance.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
      console.error("Socket transport state:", socketInstance.io?.transport?.name ?? null);
    });

    setSocket(socketInstance);

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect();
    };
  }, [user]);

  // Helper function to subscribe to events
  const subscribe = (event, callback) => {
    if (!socket) return () => {};

    socket.on(event, callback);
    return () => socket.off(event, callback);
  };

  // Helper function to emit events
  const emit = (event, data) => {
    if (!socket) return;
    socket.emit(event, data);
  };

  return {
    socket,
    isConnected,
    subscribe,
    emit,
  };
}
