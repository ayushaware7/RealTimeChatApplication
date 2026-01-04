import { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const [connected, setConnected] = useState(false); // FIXED SPELLING

  return (
    <ChatContext.Provider
      value={{
        roomId,
        username,
        connected,
        setRoomId,
        setUsername,
        setConnected     
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

const useChatContext = () => useContext(ChatContext);
export default useChatContext;
