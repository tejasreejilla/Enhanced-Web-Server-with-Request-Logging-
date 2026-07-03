# Enhanced Web Server with Request Logging (Python Version)

A modern Python Flask web server that logs client IP addresses, request types, and detailed request information.

## Features

- Modern web server using Express.js
- Logs client IP addresses for each request
- Logs HTTP request types (GET, POST, PUT, DELETE)
- Logs requested URLs and timestamps
- Detailed logging of request headers, user agent, and content type
- Modern web interface with responsive design
- API endpoint to retrieve logs
- JSON-based detailed logging

## Installation

1. Clone this repository or download the files
2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

## Usage

1. Start the server:
   ```
   python server.py
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

3. The server will log all requests to:
   - The console
   - A file named `logs/request_logs.txt`
   - Detailed logs in `logs/detailed_logs.json`

## Log Format

### Basic Logs (request_logs.txt)
Each log entry contains:
- Timestamp
- Client IP address
- Request type (GET, POST, PUT, DELETE)
- Requested URL

### Detailed Logs (detailed_logs.json)
JSON format with:
- Timestamp
- Client IP and hostname
- Request type and URL
- User agent
- Content type
- Headers
- Request count

## API Endpoints
- GET `/api/logs` - Retrieve all detailed logs

Example log entry:
```
[2023-01-01T12:00:00.000Z] Client IP: 127.0.0.1 | Request Type: GET | URL: /
```

## Testing Different Request Types

The web interface includes a button to test POST requests. When clicked, it sends a POST request to the server, which is then logged with the appropriate request type.

## Files

- `server.js` - Main server file with request logging functionality
- `public/index.html` - Simple web interface
- `package.json` - Project dependencies
- `request_logs.txt` - Log file (created when the server runs)