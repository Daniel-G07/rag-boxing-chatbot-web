import { styled } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import ChatIcon from "@mui/icons-material/Chat";

const StyledHomePage = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
  "& .hero-section": {
    textAlign: "center",
    maxWidth: "800px",
    marginBottom: "3rem",
  },
  "& .features": {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    marginBottom: "3rem",
    width: "100%",
    maxWidth: "1000px",
  },
  "& .feature-card": {
    backgroundColor: theme.palette.background.paper,
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: theme.shadows[2],
    textAlign: "center",
    border: "1px solid #c7c8c5",
  },
  "& .cta-section": {
    textAlign: "center",
  },
}));

const HomePage = () => {
  const navigate = useNavigate();

  const handleChatClick = () => {
    navigate("/chat");
  };

  const features = [
    {
      icon: "🥊",
      title: "Boxing Knowledge",
      description:
        "Learn about boxing techniques, rules, and history from our AI expert.",
    },
    {
      icon: "🏆",
      title: "Fighter Records",
      description:
        "Get detailed information about famous boxers and their fight records.",
    },
    {
      icon: "💬",
      title: "Interactive Chat",
      description:
        "Ask questions and get instant, accurate answers about boxing.",
    },
  ];

  return (
    <StyledHomePage>
      <div className="hero-section">
        <SportsMmaIcon
          style={{
            color: "red",
            fontSize: "5rem",
            marginBottom: "1rem",
          }}
        />
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "700",
            color: "#212121",
            marginBottom: "1rem",
          }}
        >
          Boxing Chatbot
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            color: "#616161",
            marginBottom: "2rem",
            lineHeight: "1.6",
          }}
        >
          Your AI-powered boxing expert. Ask questions about boxing techniques,
          famous fighters, fight records, and everything boxing-related!
        </p>
      </div>

      <div className="features">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
              {feature.icon}
            </div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "600",
                color: "#212121",
                marginBottom: "1rem",
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                color: "#616161",
                lineHeight: "1.6",
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="cta-section">
        <button
          onClick={handleChatClick}
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "1rem 2rem",
            fontSize: "1.125rem",
            fontWeight: "600",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            transition: "all 0.2s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
          }}
        >
          <ChatIcon sx={{ fontSize: "1.25rem" }} />
          Start Chatting About Boxing
        </button>
      </div>
    </StyledHomePage>
  );
};

export default HomePage;
