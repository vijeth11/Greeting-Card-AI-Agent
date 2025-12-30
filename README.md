# Greeting Card Agent 🎄✨

A Holiday Magic Assistant that creates personalized greeting cards, generates custom holiday scenes, designs sweater patterns, and creates cute avatars wearing holiday sweaters. Built with OpenAI Agents and FastMCP (Model Context Protocol).

## Features

- 🌐 **Web UI Interface**: Modern, festive browser-based chat interface with holiday theme
- 🎨 **Holiday Scene Generation**: Create cozy, high-fidelity 3D rendered winter holiday scenes with customizable themes
- 🧶 **Sweater Pattern Design**: Generate unique kawaii-style holiday sweater patterns (snowflakes, reindeer, etc.)
- 👤 **Avatar with Sweater**: Create cute, cartoon-style characters wearing custom holiday sweaters
- 💬 **Interactive Chat**: Conversational AI agent that understands and executes your holiday greeting card needs
- 📸 **Image Upload**: Upload your photos to create personalized avatars
- 🖼️ **Image Gallery**: View and manage all your generated creations
- 🔧 **MCP Server Integration**: Exposes tools via FastMCP for extensibility and integration

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **Backend**: Express.js for web server
- **AI Framework**: OpenAI Agents SDK (`@openai/agents`)
- **Protocol**: FastMCP for Model Context Protocol server
- **Validation**: Zod for schema validation
- **AI Model**: GPT-4.1

## Project Structure

```
GreetingCard/
├── public/                         # Web UI frontend
│   ├── index.html                 # Main HTML interface
│   ├── style.css                  # Festive styling with glassmorphism
│   └── app.js                     # Client-side JavaScript
├── src/
│   ├── agent.ts                   # CLI AI agent with conversation loop
│   ├── server.ts                  # FastMCP server exposing tools
│   ├── web-server.ts              # Express web server for UI
│   ├── environment.ts             # Environment configuration (API keys)
│   ├── helper/
│   │   ├── analyse_person.ts      # Person analysis utilities
│   │   └── generate_image.ts      # Image generation helper
│   └── tools/
│       ├── generate_holiday_scene.ts      # Holiday scene generator
│       ├── generate_sweater_pattern.ts    # Sweater pattern generator
│       └── generate_wearing_sweater.ts    # Avatar with sweater generator
├── static/                        # Generated images storage
├── upload/                        # User uploaded images
├── package.json
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- OpenAI API key

## Installation

1. **Clone the repository** (if not already done):
   ```bash
   cd "c:\Users\vijet\Documents\GitHub\AI Agents courses\OpenAiAgentCourse\GreetingCard"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure your OpenAI API key**:
   
   > [!IMPORTANT]
   > Update the `src/environment.ts` file with your OpenAI API key:
   
   ```typescript
   export const API_KEY = "your-openai-api-key-here";
   ```

## Usage

### 🌐 Web UI Interface (Recommended)

The easiest way to use the Holiday Magic Assistant is through the web interface:

1. **Start the MCP server** (in terminal 1):
   ```bash
   npm run server
   ```

2. **Start the web server** (in terminal 2):
   ```bash
   npm run web
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

4. **Start creating!** Chat with the assistant, upload photos, and watch your holiday creations come to life!

#### Web UI Features:
- 💬 Real-time chat interface with the AI agent
- 📤 Upload images to personalize your avatars
- 🖼️ Image gallery to view all generated creations
- ✨ Festive, kawaii-inspired design with snowfall animations
- 📱 Responsive design for mobile and desktop
- 🌙 Dark mode with glassmorphism effects

### 💻 Command Line Interface

Start the conversational AI agent in your terminal:

```bash
npm start
```

This launches an interactive chat session where you can:
- Request holiday scene generation
- Design sweater patterns
- Create avatars wearing sweaters
- Upload photos to personalize avatars

**To exit**: Type `no` when prompted.

### 🔧 Running the MCP Server Only

Start the FastMCP server to expose tools via HTTP:

```bash
npm run server
```

The server will start on `http://localhost:8000/mcp`.

### Development Mode

For development with auto-reload:

```bash
npm run build:server
```

### Inspecting the Server

To inspect available MCP tools:

```bash
npm run inspect:server
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run web` | **Start the web UI server** (port 3000) ⭐ |
| `npm run server` | Start the FastMCP server (port 8000) |
| `npm start` | Run the CLI interactive AI agent |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run build:server` | Build and run the MCP server in dev mode |
| `npm run inspect:server` | Inspect available MCP server tools |

## Example Interactions

### Generate a Holiday Scene
```
You: Generate a cozy holiday scene with birds
Agent: [Creates a winter scene with bird-themed decorations]
```

### Create a Sweater Pattern
```
You: Design a snowflake sweater pattern
Agent: [Generates a kawaii-style snowflake pattern]
```

### Avatar with Sweater
```
You: Create a cute character wearing a reindeer sweater
Agent: [Generates a cartoon avatar in a reindeer sweater]
```

### Personalized Avatar
```
You: Make me wear this sweater [uploads photo]
Agent: [Creates a personalized avatar based on your photo wearing the sweater]
```

## MCP Tools Available

The FastMCP server exposes the following tools:

1. **`generate_holiday_scene`**: Create holiday scene images with custom themes
   - Parameters: `interest` (string) - description of the theme

2. **`generate_sweater_pattern`**: Generate holiday sweater patterns
   - Parameters: `motif` (string) - pattern description (e.g., "snowflake", "reindeer")

3. **`generate_wearing_sweater`**: Create avatars wearing sweaters
   - Parameters: `image_path` (optional string) - path to user photo for personalization

4. **`add`**: Simple addition utility
   - Parameters: `a` (number), `b` (number)

## Configuration

### Web UI Server Settings

- **Port**: 3000
- **Static Files**: Served from `public/` directory
- **Generated Images**: Accessible at `/static/*`
- **Uploaded Images**: Accessible at `/upload/*`
- **Session Management**: In-memory (not persisted across restarts)

### TypeScript Configuration

The project uses strict TypeScript settings for type safety:
- Target: ESNext
- Module: NodeNext
- Strict mode enabled
- Source maps for debugging

### MCP Server Settings

- **Port**: 8000
- **Protocol**: HTTP Streaming
- **Timeout**: 120 seconds per tool execution

## Generated Content

All generated images are saved in the `static/` directory with descriptive filenames:
- Holiday scenes: `holiday_scene_{theme}.png`
- Sweater patterns: `holiday_sweater_pattern_{motif}.png`
- Avatars: `wearing_sweater_{description}.png`

## Troubleshooting

### Web UI Not Loading
If the web interface doesn't work:
1. Ensure **both servers are running**:
   - MCP server: `npm run server` (port 8000)
   - Web server: `npm run web` (port 3000)
2. Check that ports 3000 and 8000 are not in use
3. Clear browser cache and reload
4. Check browser console for errors

### API Key Issues
If you encounter authentication errors:
1. Verify your API key in `src/environment.ts`
2. Ensure the key has sufficient credits
3. Check OpenAI API status

### Server Connection Issues
If the agent can't connect to the MCP server:
1. Ensure the MCP server is running: `npm run server`
2. Verify port 8000 is not in use
3. Check firewall settings
4. Wait a few seconds after starting the MCP server before starting the web server

### Image Generation Failures
If images fail to generate:
1. Check API key permissions
2. Verify sufficient disk space in `static/` directory
3. Review error logs for specific issues
4. Ensure the MCP server is connected (check web server logs)

### Images Not Displaying in Gallery
If generated images don't show:
1. Check the browser console for 404 errors
2. Verify images are in the `static/` directory
3. Ensure file paths in responses are correct
4. Try refreshing the page

## Dependencies

### Production
- `@openai/agents`: ^0.3.7 - OpenAI Agents SDK
- `express`: ^4.18.2 - Web server framework
- `fastmcp`: ^3.25.4 - FastMCP server implementation
- `zod`: ^3.25.76 - Schema validation

### Development
- `@types/express`: ^4.17.21 - Express type definitions
- `@types/node`: ^25.0.3 - Node.js type definitions
- `typescript`: ^5.9.3 - TypeScript compiler

## License

ISC

## Author

Created as part of the OpenAI Agent Course

---

**Happy Holidays! 🎄✨**
