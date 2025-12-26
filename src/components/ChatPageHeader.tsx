import { styled } from "@mui/material";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import type { FC } from "react";

const StyledChatPageHeader = styled("nav")({
  backgroundColor: "red",
  color: "white",
  display: "flex",
  justifyContent: "flex-Start",
  alignItems: "center",
  width: "100%",

  "& .logo": {
    display: "flex",
    color: "white",
  },
});

type ChatPageHeaderProps = {
  handleBackToHome: () => void;
};

const ChatPageHeader: FC<ChatPageHeaderProps> = ({ handleBackToHome }) => {
  return (
    <StyledChatPageHeader className="navigation">
      <ArrowBackIcon
        onClick={handleBackToHome}
        style={{ fontSize: "2rem", cursor: "pointer" }}
      />
      <div className="logo">
        <SportsMmaIcon style={{ color: "white", fontSize: "4rem" }} />
        <h1>Boxing Chatbot</h1>
      </div>
    </StyledChatPageHeader>
  );
};

export default ChatPageHeader;
