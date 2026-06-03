import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerContainerTools(server: McpServer) {
  server.tool(
    "modal_container_list",
    "List all containers that are currently running.",
    {
      appId: z.string().optional().describe("List containers running for a specific App"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appId, env }) => {
      const args = ["container", "list", "--json"];
      if (appId) args.push("--app-id", appId);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_container_exec",
    "Execute a command in a container.",
    {
      containerId: z.string().describe("ID of the container (e.g. ta-123456)"),
      command: z.string().describe("Command to execute")
    },
    async ({ containerId, command }) => {
      const { stdout } = await execModal(["container", "exec", "--no-pty", containerId, ...command.split(" ")]);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_container_logs",
    "Fetch logs for a specific container.",
    {
      containerId: z.string().describe("ID of the container"),
      tail: z.number().optional().describe("Show only the last N log entries"),
      since: z.string().optional().describe("Start of time range (e.g. '1d', '2h')"),
      source: z.string().optional().describe("Filter by source: 'stdout', 'stderr', or 'system'")
    },
    async ({ containerId, tail, since, source }) => {
      const args = ["container", "logs"];
      if (tail) args.push("--tail", tail.toString());
      if (since) args.push("--since", since);
      if (source) args.push("--source", source);
      args.push(containerId);
      const { stdout } = await execModal(args);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_container_stop",
    "Terminate a running container.",
    {
      containerId: z.string().describe("ID of the container to stop")
    },
    async ({ containerId }) => {
      const { stdout } = await execModal(["container", "stop", "-y", containerId]);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
