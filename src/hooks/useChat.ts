// src/hooks/useChat.ts
import { useState, useCallback, useRef, useEffect } from "react";
import { Socket } from "socket.io-client";
import type {
  ChatMessage,
  ChatResponse,
  StreamingChunk,
} from "../types/socket";

export const useChat = (socket: Socket | null, roomId: string) => {
  const [messages, setMessages] = useState<ChatResponse[]>([]);
  const [streamingMessage, setStreamingMessage] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentMessageId, setCurrentMessageId] = useState<string | null>(null);
  const streamingTimeoutRef = useRef<number | null>(null);

  const joinRoom = useCallback(() => {
    if (socket && roomId) {
      socket.emit("join-chat", roomId);
    }
  }, [socket, roomId]);

  const leaveRoom = useCallback(() => {
    if (socket && roomId) {
      socket.emit("leave-chat", roomId);
    }
  }, [socket, roomId]);

  const sendMessage = (query: string) => {
    if (!socket || !roomId || !query.trim()) return;

    const message: ChatMessage = {
      query: query.trim(),
      roomId,
      messageId: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    setMessages((prev) => [
      ...prev,
      {
        query: message.query,
        answer: "",
        context: "",
        timestamp: new Date().toISOString(),
        userId: socket.id,
        messageId: message.messageId,
        isComplete: false,
        isUserMessage: true,
      },
    ]);
    console.log("messages", messages);

    socket.emit("send-message", message);
  };

  useEffect(() => {
    if (!socket) return;

    const handleMessageResponse = (data: ChatResponse) => {
      console.log("recieved message", data);
      if (data.isComplete) {
        setMessages((prev) => [...prev, data]);
      }
    };

    const handleStreamingChunk = (data: StreamingChunk) => {
      console.log("streaming chunk", data);
      if (data.messageId !== currentMessageId) {
        setCurrentMessageId(data.messageId);
        setStreamingMessage("");
        setIsStreaming(true);
      }

      setStreamingMessage((prev) => prev + data.chunk);
    };

    const handleStreamingComplete = (data: {
      messageId: string;
      timestamp: string;
    }) => {
      if (data.messageId === currentMessageId) {
        setIsStreaming(false);
        setStreamingMessage("");
        setCurrentMessageId(null);
      }
    };

    const handleUserJoined = (data: {
      userId: string;
      roomId: string;
      timestamp: string;
    }) => {
      console.log(`User ${data.userId} joined room ${data.roomId}`);
    };

    const handleError = (error: { message: string; code?: string }) => {
      console.error("Socket error:", error);
    };

    // Set up event listeners
    socket.on("user-joined", handleUserJoined);
    socket.on("message-response", handleMessageResponse);
    socket.on("streaming-chunk", handleStreamingChunk);
    socket.on("streaming-complete", handleStreamingComplete);

    // Cleanup
    return () => {
      socket.off("message-response", handleMessageResponse);
      socket.off("streaming-chunk", handleStreamingChunk);
      socket.off("streaming-complete", handleStreamingComplete);
      socket.off("user-joined", handleUserJoined);
      socket.off("error", handleError);
    };
  }, [socket, currentMessageId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamingTimeoutRef.current) {
        clearTimeout(streamingTimeoutRef.current);
      }
    };
  }, []);

  return {
    messages,
    streamingMessage,
    isStreaming,
    joinRoom,
    leaveRoom,
    sendMessage,
  };
};
