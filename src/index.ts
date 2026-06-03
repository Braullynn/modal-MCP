#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { registerEnvironmentTools } from "./tools/environment.js";
import { registerAppTools } from "./tools/app.js";
import { registerSecretTools } from "./tools/secret.js";
import { registerVolumeTools } from "./tools/volume.js";
import { registerContainerTools } from "./tools/container.js";
import { registerDeployTools } from "./tools/deploy.js";

const server = new McpServer({
  name: "modal-mcp-server",
  version: "1.0.0",
});

// Register all tool modules
registerEnvironmentTools(server);
registerAppTools(server);
registerSecretTools(server);
registerVolumeTools(server);
registerContainerTools(server);
registerDeployTools(server);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Modal MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
