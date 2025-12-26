// src/types/socket.ts
export interface ChatMessage {
  query: string;
  roomId: string;
  userId?: string;
  messageId?: string;
}

export interface ChatResponse {
  query: string;
  answer: string;
  context: string;
  timestamp: string;
  userId?: string;
  messageId?: string;
  isComplete?: boolean;
  isUserMessage: boolean;
}

export interface StreamingChunk {
  messageId: string;
  chunk: string;
  isComplete: boolean;
  timestamp: string;
}

export interface TypingIndicator {
  userId: string;
  roomId: string;
  isTyping: boolean;
}

export interface UserJoined {
  userId: string;
  roomId: string;
  username?: string;
  timestamp: string;
}

export interface UserLeft {
  userId: string;
  roomId: string;
  timestamp: string;
}

export interface ConnectionDetails {
  socketId: number;
  message: string;
}
