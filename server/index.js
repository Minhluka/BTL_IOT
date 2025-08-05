// ExpressJS server with MQTT and WebSocket
// ExpressJS on port 3000
const express = require('express');
const app = express();
// cors
const cors = require('cors');
app.use(cors());

// mqtt init
const mqtt = require('mqtt');
const mqttClient = mqtt.connect('mqtt://localhost:1883');

// websocket server init
const server = require('http').createServer(app);
const WebSocket = require('ws');

const wss = new WebSocket.Server({
    server: server
});


// import models
const Sensor = require('./src/models/sensor.model');
const Action = require('./src/models/action.model');

// Check connection and subscribe to topics
mqttClient.on('connect', () => {
    console.log('Connected to MQTT broker');
    mqttClient.subscribe('sensorPub');
    mqttClient.subscribe('actionPub');
});

mqttClient.on('message', (topic, message) => {
    if (topic === "sensorPub") {
        Sensor.insertData(JSON.parse(message.toString()), (result) => {

            // console.log('message:', message)
            // console.log(result);
        });
    }
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message.toString());
        }
    });
});

wss.on('connection', function connection(ws) {
    console.log('Client Connected');
    ws.on('message', (message) => {
        var data = JSON.parse(message.toString());
        Action.insertData(data, (result) => {
            // console.log('data:', data)
            // console.log(result);
        });
        mqttClient.publish("actionSub", JSON.stringify(data) /* convert data json to string*/);
    });
    ws.on('close', () => {
        console.log('Client Disconnected')
    });
});

// Using routes
require('./src/routes/sensor.route')(app);
require('./src/routes/action.route')(app);

server.listen(3000, () => {
    console.log("http://localhost:3000")
});
