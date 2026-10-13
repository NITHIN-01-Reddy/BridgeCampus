import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import http from "http";

import { Server } from "socket.io";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import webinarRoutes from "./routes/webinarRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import userRoutes
from "./routes/userRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import savedJobRoutes
from "./routes/savedJobRoutes.js";
import profileRoutes
from "./routes/profileRoutes.js";
import recommendationRoutes
from "./routes/recommendationRoutes.js";
import courseRoutes
from "./routes/courseRoutes.js";
import lmsCourseRoutes from "./routes/lms/lmsCourseRoutes.js";
import lessonRoutes
from "./routes/lms/lessonRoutes.js";

import companyRoutes from "./routes/placement/companyRoutes.js";


import bridgeAIRoutes from "./routes/bridgeAIRoutes.js";
import knnRoutes from "./knnRecommendationModule.js";

connectDB();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/registration-requests", registrationRoutes);

app.use("/api/posts", postRoutes);
app.use("/api/webinars", webinarRoutes);
app.use(
  "/api/messages",
  messageRoutes
);
app.use("/api/users", userRoutes);
app.use(
"/api/jobs",
jobRoutes
);
app.use(
"/api/saved-jobs",
savedJobRoutes
);
app.use(
  "/api/profile",
  profileRoutes
);
app.use(
"/api/recommendations",
recommendationRoutes
);
app.use(
"/api/courses",
courseRoutes
);
app.use(
  "/api/lms/courses",
  lmsCourseRoutes
);
app.use(
"/api/lms/lessons",
lessonRoutes
);
app.use(
  "/api/placement/companies",
  companyRoutes
);


app.use("/api/v1/bridge-ai", bridgeAIRoutes);

app.use("/api/v1/knn", knnRoutes);


app.get("/", (req, res) => {
  res.send("BridgeCampus API Running");
});

const onlineUsers = {};

io.on("connection", (socket) => {

  console.log("User Connected");

  socket.on("join", (userId) => {

    onlineUsers[userId] = socket.id;

    io.emit(
      "onlineUsers",
      Object.keys(onlineUsers)
    );

  });

  socket.on(
    "privateMessage",
    (data) => {

      const {
        senderId,
        receiverId,
        message,
      } = data;

      const receiverSocketId =
        onlineUsers[receiverId];

      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "receiveMessage",
          {
            senderId,
            message,
          }
        );

      }

    }
  );

  socket.on("disconnect", () => {

    for (const userId in onlineUsers) {

      if (
        onlineUsers[userId] ===
        socket.id
      ) {
        delete onlineUsers[userId];
      }

    }

    io.emit(
      "onlineUsers",
      Object.keys(onlineUsers)
    );

    console.log(
      "User Disconnected"
    );

  });

});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});