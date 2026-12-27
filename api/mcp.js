import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

export default async function handler(req, res) {
  if (!["GET", "POST", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).end("Method Not Allowed");
  }

  const server = new McpServer({
    name: "city-life-mcp",
    version: "1.0.0"
  });

  server.tool(
    "server_status",
    "Check whether the CITY LIFE MCP server is running",
    {},
    async () => ({
      content: [
        {
          type: "text",
          text: "CITY LIFE MCP server is running!"
        }
      ]
    })
  );

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);

  await transport.handleRequest(
    req,
    res,
    req.method === "POST" ? req.body : undefined
  );
}
