import SportsMmaIcon from "@mui/icons-material/SportsMma";
import { styled } from "@mui/material";
import type { FC } from "react";

const StyledChatPageHero = styled("div")({
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  padding: "2rem",
  borderBottom: "1px solid #c7c8c5",
  "& .topics": {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "1rem",
  },
});

type ChatPageHeroProps = {
  isConnected: boolean;
  socketId: number | null;
  chatId: string;
  error: string | null;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
};

const topics = [
  "Boxing techniques",
  "Famous boxers",
  "Fight records",
  "Boxing history",
  "Current champions",
  "Boxing rules",
];

const ChatPageHero: FC<ChatPageHeroProps> = ({
  isConnected,
  socketId,
  chatId,
  error,
  setInputValue,
}) => {
  const renderTopic = (topic: string) => {
    return (
      <div
        key={topic}
        style={{
          borderRadius: "10px",
          backgroundColor: "red",
          color: "white",
          padding: ".5rem 1rem",
          fontSize: "0.875rem",
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
        onClick={() => setInputValue(`Tell me about ${topic.toLowerCase()}`)}
      >
        {topic}
      </div>
    );
  };

  return (
    <StyledChatPageHero className="hero">
      <SportsMmaIcon style={{ color: "red", fontSize: "4rem" }} />
      <h1>Welcome to Boxing Chatbot! 🥊</h1>
      <p>I'm your AI boxing expert. Ask me anything about:</p>
      <div
        style={{
          marginBottom: "1rem",
          fontSize: "0.875rem",
          color: isConnected ? "green" : "red",
        }}
      >
        Status:{" "}
        {isConnected
          ? `🟢 Connected to room: ${chatId} and socket: ${socketId}`
          : "🔴 Disconnected"}
        {error && <span style={{ color: "red" }}> - {error}</span>}
      </div>
      <div className="topics">
        {topics.map((topic) => {
          return renderTopic(topic);
        })}
      </div>
    </StyledChatPageHero>
  );
};

export default ChatPageHero;
