import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import db from "./config/db.js";

dotenv.config();

const app = express();

let onlineUsers = [];

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {

  res.send("API Running");

});

const server = http.createServer(app);

const io = new Server(server, {

  cors: {

    origin: "http://localhost:5173",

    methods: ["GET", "POST"]

  }

});

io.on("connection", (socket) => {

  console.log("User connected");

  socket.on("join", (name) => {

    onlineUsers.push({

      id: socket.id,

      name

    });

    io.emit("online_users", onlineUsers);

  });

  socket.on("send_message", (data) => {

    io.emit("receive_message", data);

  });

  socket.on("typing", (name) => {

    socket.broadcast.emit(
      "show_typing",
      name
    );

  });

  socket.on("disconnect", () => {

    onlineUsers = onlineUsers.filter(
      (user) => user.id !== socket.id
    );

    io.emit("online_users", onlineUsers);

    console.log("User disconnected");

  });

});

server.listen(5000, () => {

  console.log("Server running on port 5000");

});