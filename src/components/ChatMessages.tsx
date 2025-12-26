import { useEffect, useRef, type FC } from "react";
import type { ChatResponse } from "../types/socket";
import { Box, styled } from "@mui/material";

type ChatMessagesProps = {
  messages: ChatResponse[];
  streamingMessage: string;
  isStreaming: boolean;
};

const StyledChatMessages = styled(Box)(({ theme }) => ({
  flex: 1,
  width: "100%",
  overflowY: "auto",
  padding: "1.5rem",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  backgroundColor: theme.palette.background.default,
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",

  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: theme.palette.grey[300],
    borderRadius: "10px",
  },

  "& .user-message": {
    alignSelf: "flex-end",
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    padding: "0.75rem 1rem",
    borderRadius: "18px 18px 4px 18px",
    maxWidth: "75%",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    margin: 0,
  },

  "& .ai-message, & .streaming-message": {
    alignSelf: "flex-start",
    backgroundColor: theme.palette.grey[200],
    color: theme.palette.text.primary,
    padding: "0.75rem 1rem",
    borderRadius: "18px 18px 18px 4px",
    width: "fit-content",
    maxWidth: "75%",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    margin: 0,
  },

  "& .cursor": {
    display: "inline-block",
    marginLeft: "4px",
    width: "8px",
    height: "15px",
    backgroundColor: theme.palette.secondary.main,
    verticalAlign: "middle",
    animation: "blink 1s step-end infinite",
  },

  "@keyframes blink": {
    "0%, 100%": { opacity: 1 },
    "50%": { opacity: 0 },
  },
}));

const ChatMessages: FC<ChatMessagesProps> = ({
  messages,
  streamingMessage,
  isStreaming,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  console.log("scrollRef", scrollRef.current?.scrollHeight);
  // Auto-scroll logic
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, streamingMessage]);

  return (
    <StyledChatMessages ref={scrollRef}>
      {messages.map((message) => (
        <div
          key={message.messageId}
          className={message.isUserMessage ? "user-message" : "ai-message"}
        >
          {message.isUserMessage ? message.query : message.answer}
        </div>
      ))}

      {isStreaming && (
        <div className="streaming-message">
          {streamingMessage}
          <span className="cursor" />
        </div>
      )}
    </StyledChatMessages>
  );
};

export default ChatMessages;
