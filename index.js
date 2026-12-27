import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

const app = express();
app.use(express.json());

const server = new McpServer({
  name: "city-life-mcp",
  version: "1.0.0"
});

server.tool(
  "send_task",
  "Send a development task for the CITY LIFE project",
  {},
  async () => ({
    content: [
      {
        type: "text",
        text: "CITY LIFE MCP server is running."
      }
    ]
  })
);

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/", (req, res) => {
  res.send("CITY LIFE MCP Server is running");
});

app.listen(process.env.PORT || 3000);
