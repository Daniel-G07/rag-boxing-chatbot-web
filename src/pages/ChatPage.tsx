import { styled } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useCallback } from "react";
import ChatPageHeader from "../components/ChatPageHeader";
import SendIcon from "@mui/icons-material/Send";
import { useSocket } from "../hooks/useSocket";
import { useChat } from "../hooks/useChat";
import { v4 as uuidv4 } from "uuid";
import ChatPageHero from "../components/ChatPageHero";
import ChatMessages from "../components/ChatMessages";

// Styled components using theme
const StyledChatPage = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
}));

const StyledChatContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  border: "1px solid #c7c8c5",
  alignItems: "center",
  width: "90%",
  maxWidth: "1400px",
  height: "calc(100vh - 120px)",
  "& .chat-input": {
    width: "100%",
    padding: "1rem",
    borderTop: "1px solid #c7c8c5",
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  "@keyframes blink": {
    "0%, 50%": { opacity: 1 },
    "51%, 100%": { opacity: 0 },
  },
}));

const ChatPage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const chatIdRef = useRef<string>(uuidv4());
  const chatId = chatIdRef.current;

  // Socket and chat functionality
  const { socket, connectionDetails, isConnected, error } = useSocket(
    "http://localhost:3002"
  );
  const socketId = connectionDetails ? connectionDetails.socketId : 0;
  const {
    messages,
    isStreaming,
    streamingMessage,
    joinRoom,
    leaveRoom,
    sendMessage,
  } = useChat(socket, chatId);

  const handleBackToHome = () => {
    navigate("/");
  };

  // Join room when connected
  useEffect(() => {
    if (isConnected) {
      joinRoom();
    }
    return () => {
      leaveRoom();
    };
  }, [isConnected]);

  const handleSendMessage = useCallback(() => {
    if (!inputValue.trim()) return;

    sendMessage(inputValue);
    setInputValue("");
  }, [inputValue, sendMessage]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <StyledChatPage>
      <ChatPageHeader handleBackToHome={handleBackToHome} />
      <StyledChatContainer>
        <ChatPageHero
          isConnected={isConnected}
          socketId={socketId}
          chatId={chatId}
          error={error}
          setInputValue={setInputValue}
        />
        <ChatMessages
          messages={messages}
          isStreaming={isStreaming}
          streamingMessage={streamingMessage}
        />

        <div className="chat-input">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about boxing, boxers, or boxing records..."
            style={{
              flex: 1,
              padding: "0.75rem 1rem",
              border: "1px solid #c7c8c5",
              borderRadius: "8px",
              fontSize: "0.875rem",
              outline: "none",
              opacity: isConnected ? 1 : 0.5,
            }}
          />
          <button
            onClick={handleSendMessage}
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "0.75rem 1.5rem",
              cursor: inputValue.trim() ? "pointer" : "not-allowed",
              opacity: inputValue.trim() ? 1 : 0.5,
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: "600",
              transition: "all 0.2s ease",
            }}
          >
            <SendIcon sx={{ fontSize: "1rem" }} />
            Send
          </button>
        </div>
      </StyledChatContainer>
    </StyledChatPage>
  );
};

export default ChatPage;
