import React from "react";
import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

const Chat = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typing, setTyping] = useState("");

  const sendMessage = () => {
    if (message.trim() === "") return;

    const data = {
      text: message,
      name: user?.name || "Guest",
      time:new Date().toLocaleTimeString([],{
        hour:"2-digit",
        minute:"2-digit"
      })
    };

    socket.emit("send_message", data);
    setMessage("");
  };

  useEffect(() => {
    socket.emit("join",user?.name || "Guest");
    socket.on("online_users",(users)=>{
      setOnlineUsers(users);
    });

    socket.on("receive_message", (data) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        data
      ]);
    });
    socket.on("show_typing", (name) => {
  setTyping(`${name} is typing...`);
  setTimeout(() => {
    setTyping("");
  }, 1000);

});

  }, []);

  return (
    <div style={{padding: "20px" }}>

      <h1>Realtime Chat</h1>
      <h3>Online Users</h3>

{
  onlineUsers.map((u, index) => (
    <p key={index}>
      🟢 {u.name}
    </p>

  ))
}
      <div style={{
          border: "1px solid gray",
          height: "400px",
          overflowY: "scroll",
          padding: "10px",
          marginBottom: "20px"
        }}>

        {
          messages.map((msg, index) => (

            <div key={index}
              style={{
                display: "flex",

                justifyContent:
                  msg.name === user?.name
                    ? "flex-end"
                    : "flex-start",
                marginBottom: "10px"
              }}>

              <div style={{
                  background:
                    msg.name === user?.name
                      ? "#DCF8C6"
                      : "#ECECEC",
                  padding: "10px",
                  borderRadius: "10px",
                  maxWidth: "250px"
                }}>
                  <div style={{
                    display: "flex",
                    gap:"10px",
                    alignItems:"center"
                  }}>
                   <strong>{msg.name || msg.sender}</strong>
                   <small>{msg.time}</small>
                </div>
                <p> {msg.text}</p>

              </div>

            </div>
          ))
        }
      </div>

      <input type="text" placeholder="Enter message" value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        style={{padding: "10px",width: "300px"}}/>

      <button onClick={sendMessage} style={{
          padding: "10px",
          marginLeft: "10px"
        }}>
        Send
      </button>

    </div>

  );

};

export default Chat;