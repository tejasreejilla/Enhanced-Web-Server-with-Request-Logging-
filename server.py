from flask import Flask, request, jsonify, render_template, send_from_directory
import os
import json
import datetime
import socket

app = Flask(__name__, template_folder='templates')

# Create logs directory if it doesn't exist
if not os.path.exists('logs'):
    os.makedirs('logs')

# Initialize log files
request_log_file = 'logs/request_logs.txt'
detailed_log_file = 'logs/detailed_logs.json'

# Initialize detailed logs
if os.path.exists(detailed_log_file):
    try:
        with open(detailed_log_file, 'r') as f:
            detailed_logs = json.load(f)
    except:
        detailed_logs = []
else:
    detailed_logs = []

# Request counter
request_count = 0

# Get server hostname and IP
hostname = socket.gethostname()
try:
    server_ip = socket.gethostbyname(hostname)
except:
    server_ip = '127.0.0.1'

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit', methods=['GET', 'POST', 'PUT', 'DELETE'])
def submit():
    global request_count
    request_count += 1
    
    # Log request information
    client_ip = request.remote_addr
    request_type = request.method
    url = request.path
    timestamp = datetime.datetime.now().isoformat()
    
    # Basic logging
    log_entry = f"[{timestamp}] Client IP: {client_ip} | Request Type: {request_type} | URL: {url}\n"
    print(log_entry.strip())
    
    with open(request_log_file, 'a') as f:
        f.write(log_entry)
    
    # Detailed logging
    user_agent = request.headers.get('User-Agent', 'Unknown')
    content_type = request.headers.get('Content-Type', 'Unknown')
    
    detailed_log = {
        'timestamp': timestamp,
        'client_ip': client_ip,
        'request_type': request_type,
        'url': url,
        'user_agent': user_agent,
        'content_type': content_type,
        'headers': dict(request.headers),
        'request_count': request_count
    }
    
    detailed_logs.append(detailed_log)
    
    with open(detailed_log_file, 'w') as f:
        json.dump(detailed_logs, f, indent=2)
    
    # Return response based on request type
    if request_type == 'GET':
        return jsonify({'message': 'GET request received', 'client_ip': client_ip})
    elif request_type == 'POST':
        return jsonify({'message': 'POST request received', 'client_ip': client_ip})
    elif request_type == 'PUT':
        return jsonify({'message': 'PUT request received', 'client_ip': client_ip})
    elif request_type == 'DELETE':
        return jsonify({'message': 'DELETE request received', 'client_ip': client_ip})

@app.route('/api/logs')
def get_logs():
    return jsonify(detailed_logs)

@app.route('/favicon.ico')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'),
                               'favicon.ico', mimetype='image/vnd.microsoft.icon')

if __name__ == '__main__':
    # Create log files if they don't exist
    if not os.path.exists(request_log_file):
        with open(request_log_file, 'w') as f:
            f.write("")
    
    print(f"Server is running on http://localhost:5000")
    print(f"Server hostname: {hostname}, IP: {server_ip}")
    print(f"Client IPs and request types are being logged to {request_log_file}")
    print(f"Detailed logs are being stored in {detailed_log_file}")
    
    app.run(host='0.0.0.0', port=5000, debug=True)