const express = require('express');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Create Express app
const app = express();
const PORT = 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// Get server hostname and IP
const hostname = os.hostname();
const networkInterfaces = os.networkInterfaces();
const serverIP = Object.values(networkInterfaces)
    .flat()
    .filter(details => details.family === 'IPv4' && !details.internal)
    .map(details => details.address)[0] || 'localhost';

// Request counter
let requestCount = 0;

// Enhanced middleware to log client IPs and request types
app.use((req, res, next) => {
    // Increment request counter
    requestCount++;
    
    // Get request details
    const clientIP = req.ip || req.socket.remoteAddress;
    const requestType = req.method;
    const requestUrl = req.url;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const contentType = req.headers['content-type'] || 'Not specified';
    const timestamp = new Date().toISOString();
    
    // Create detailed log message
    const logMessage = `[${timestamp}] Client IP: ${clientIP} | Request Type: ${requestType} | URL: ${requestUrl}\n`;
    const detailedLog = {
        id: requestCount,
        timestamp: timestamp,
        clientIP: clientIP,
        method: requestType,
        url: requestUrl,
        userAgent: userAgent,
        contentType: contentType,
        headers: req.headers
    };
    
    // Log to console
    console.log(logMessage.trim());
    
    // Log to file
    fs.appendFile('request_logs.txt', logMessage, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        }
    });
    
    // Store detailed log in a separate JSON file
    fs.appendFile('detailed_logs.json', JSON.stringify(detailedLog) + '\n', (err) => {
        if (err) {
            console.error('Error writing to detailed log file:', err);
        }
    });
    
    // Add request info to response for debugging
    res.locals.requestInfo = {
        id: requestCount,
        timestamp: timestamp,
        clientIP: clientIP,
        method: requestType
    };
    
    next();
});

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handle GET requests to /submit
app.get('/submit', (req, res) => {
    res.json({ 
        message: 'GET request received successfully',
        requestInfo: res.locals.requestInfo,
        serverInfo: {
            hostname: hostname,
            ip: serverIP,
            totalRequests: requestCount
        }
    });
});

// Handle POST requests to /submit
app.post('/submit', (req, res) => {
    res.json({ 
        message: 'POST request received successfully',
        requestInfo: res.locals.requestInfo,
        receivedData: req.body,
        serverInfo: {
            hostname: hostname,
            ip: serverIP,
            totalRequests: requestCount
        }
    });
});

// Handle PUT requests to /submit
app.put('/submit', (req, res) => {
    res.json({ 
        message: 'PUT request received successfully',
        requestInfo: res.locals.requestInfo,
        receivedData: req.body,
        serverInfo: {
            hostname: hostname,
            ip: serverIP,
            totalRequests: requestCount
        }
    });
});

// Handle DELETE requests to /submit
app.delete('/submit', (req, res) => {
    res.json({ 
        message: 'DELETE request received successfully',
        requestInfo: res.locals.requestInfo,
        serverInfo: {
            hostname: hostname,
            ip: serverIP,
            totalRequests: requestCount
        }
    });
});

// API endpoint to get all logs
app.get('/api/logs', (req, res) => {
    fs.readFile('request_logs.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading log file:', err);
            return res.status(500).json({ error: 'Failed to read logs' });
        }
        
        const logs = data.trim().split('\n').map(log => {
            return { raw: log };
        });
        
        res.json({ logs });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Server hostname: ${hostname}, IP: ${serverIP}`);
    console.log(`Client IPs and request types are being logged to request_logs.txt`);
    console.log(`Detailed logs are being stored in detailed_logs.json`);
});