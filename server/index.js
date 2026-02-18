const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

//Create HTTP server
const server = http.createServer(app);

//Attach socket.io
const io = new Server(server,{
    cors:{
        origin: "http://localhost:5173",
        methods:["GET","POST"],
    },
});

//Listen for socket connection 
io.on("connection",(socket)=>{
    console.log("user connected:",socket.id);

    socket.on("send_message",(data)=>{
        io.emit("receive_message",data);
    });

    socket.on("disconnect",()=>{
        console.log("user disconnected:",socket.id);
    });
});

//start server
server.listen(5000,()=>{
    console.log("Server running on port 5000");
})
