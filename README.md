# MCP Todo List

A full-stack todo list application with a Node.js/Express backend server and Vue 3 frontend, demonstrating a minimal MCP-like API architecture.

## 📋 Project Structure

```
mcp-todo-list/
├── client/                 # Vue 3 frontend application
│   ├── src/
│   │   ├── App.vue        # Main todo list component
│   │   ├── app.css        # Global styles
│   │   └── main.js        # App entry point
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Client dependencies
└── server/                # Node.js/Express backend
    ├── server.js          # Main API server
    └── package.json       # Server dependencies
```

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v20.19.0+ or v22.12.0+
- **npm**: Included with Node.js

### Installation

1. **Install server dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

#### Start the Backend Server

From the `server/` directory:

```bash
npm start
```

or for development with auto-reload:

```bash
npm run dev
```

The server will run on **http://localhost:3000**

#### Start the Frontend Client

From the `client/` directory:

```bash
npm run dev
```

The client will be available at **http://localhost:5173** (or the port shown in terminal)

#### Production Build

Build the client for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## 📡 API Endpoints

The server exposes the following REST endpoints (POST-based MCP-style):

| Endpoint | Method | Description | Body |
|----------|--------|-------------|------|
| `/tools/todo_create` | POST | Create a new todo | `{ "text": "string" }` |
| `/tools/todo_list` | POST | Get all todos | `{}` |
| `/tools/todo_update` | POST | Update a todo | `{ "id": number, "text": "string" }` |
| `/tools/todo_delete` | POST | Delete a todo | `{ "id": number }` |

### Example API Usage

**Create a todo:**
```bash
curl -X POST http://localhost:3000/tools/todo_create \
  -H "Content-Type: application/json" \
  -d '{"text":"Learn Vue 3"}'
```

**List all todos:**
```bash
curl -X POST http://localhost:3000/tools/todo_list \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Update a todo:**
```bash
curl -X POST http://localhost:3000/tools/todo_update \
  -H "Content-Type: application/json" \
  -d '{"id":1,"text":"Updated todo text"}'
```

**Delete a todo:**
```bash
curl -X POST http://localhost:3000/tools/todo_delete \
  -H "Content-Type: application/json" \
  -d '{"id":1}'
```

## 🎨 Frontend Features

- **Create** new todos with a simple form
- **Read** all todos from the server
- **Update** todo text inline with an edit mode
- **Delete** todos with confirmation
- **Refresh** button to reload todos from server
- **Status messages** for user feedback
- **Loading states** for async operations
- **Responsive design** with Tailwind CSS

### Tech Stack (Client)

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next-generation build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Tailwind UI** - Pre-built components

## 🔧 Backend Features

- **Express.js** - Minimal web framework
- **CORS** - Enabled for cross-origin requests
- **In-memory storage** - Simple data persistence (resets on restart)
- **POST-based API** - MCP-inspired tool pattern

### Tech Stack (Server)

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **CORS** - Cross-Origin Resource Sharing middleware
- **Nodemon** (dev) - Auto-restart on file changes

## 📝 Available Scripts

### Server

```bash
cd server
npm start          # Run the server
npm run dev        # Run with auto-reload (requires nodemon)
```

### Client

```bash
cd client
npm run dev        # Start development server with HMR
npm run build      # Build for production
npm run preview    # Preview the production build
npm run format     # Format code with Prettier
```

## 🔌 Configuration

### Server

- **PORT**: Default is 3000 (can be set via environment variable `PORT`)
- **CORS**: Accepts requests from all origins (`*`)

### Client

- **API Base URL**: `http://localhost:3000` (configured in `App.vue`)
- Edit the `API_BASE` property in the component to change the server URL

## 📦 Dependencies

### Server

- **express**: ^4.18.2
- **cors**: ^2.8.5
- **ajv**: ^8.12.0 (JSON Schema validation)

### Client

- **vue**: ^3.5.22
- **tailwindcss**: ^4.1.17
- **@tailwindcss/vite**: ^4.1.17
- **vite**: Latest rolldown-vite

## 🛠️ Development

### Formatting Code

Format the client code with Prettier:

```bash
cd client
npm run format
```

### Extending the API

To add new endpoints, edit `server/server.js`:

```javascript
app.post("/tools/your_endpoint", (req, res) => {
  // Your logic here
  res.json({ result: "..." });
});
```

### Modifying the UI

Edit `client/src/App.vue` to customize the interface. The component includes:
- `data()` - Reactive state
- `methods` - Event handlers and API calls
- `template` - HTML structure with Tailwind classes
- `<style scoped>` - Component-specific styles

## 🐛 Troubleshooting

**Frontend can't connect to backend:**
- Ensure the server is running on port 3000
- Check `API_BASE` in `App.vue` matches your server URL
- Verify CORS is enabled (it is by default)

**Port already in use:**
- Server: Set `PORT` environment variable to a different port
- Client: Vite will prompt for an alternative port

**Todo state lost after restart:**
- This is expected - todos are stored in memory only
- To persist data, modify `server.js` to use a database

## 📄 License

Not specified. Consider adding a LICENSE file (MIT, Apache 2.0, etc.)

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Submit a pull request

---

**Happy coding!** 🎉
