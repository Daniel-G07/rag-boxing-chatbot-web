// src/hooks/useSocket.ts
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import type { ConnectionDetails } from "../types/socket";

export const useSocket = (url: string) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connectionDetails, setConnectionDetails] =
    useState<ConnectionDetails | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOnConnection = (data: ConnectionDetails) => {
    setConnectionDetails(data);
  };

  useEffect(() => {
    const newSocket = io(url, {
      transports: ["websocket", "polling"],
      timeout: 20000,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    newSocket.on("connect", () => {
      console.log("Connected to chat server");
      setIsConnected(true);
      setError(null);
    });

    newSocket.on("connected", handleOnConnection);
    newSocket.on("disconnect", () => {
      console.log("Disconnected from chat server");
      setIsConnected(false);
    });

    newSocket.on("connect_error", (err) => {
      console.error("Connection error:", err);
      setError("Failed to connect to chat server");
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [url]);

  return { socket, connectionDetails, isConnected, error };
};
