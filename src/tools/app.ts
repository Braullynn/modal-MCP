import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerAppTools(server: McpServer) {
  server.tool(
    "modal_app_list",
    "List Apps that are running, deployed or recently stopped.",
    {
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ env }) => {
      const { stdout } = await execModal(["app", "list", "--json"], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_app_history",
    "Show an App's deployment history.",
    {
      appIdentifier: z.string().describe("App name or ID"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appIdentifier, env }) => {
      const { stdout } = await execModal(["app", "history", "--json", appIdentifier], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_app_logs",
    "Fetch logs for an App.",
    {
      appIdentifier: z.string().describe("App name or ID"),
      tail: z.number().optional().describe("Show only the last N log entries"),
      since: z.string().optional().describe("Start of time range (e.g. '1d', '2h')"),
      source: z.string().optional().describe("Filter by source: 'stdout', 'stderr', or 'system'"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appIdentifier, tail, since, source, env }) => {
      const args = ["app", "logs"];
      if (tail) args.push("--tail", tail.toString());
      if (since) args.push("--since", since);
      if (source) args.push("--source", source);
      args.push(appIdentifier);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_app_stop",
    "Permanently stop an App and terminate its running containers.",
    {
      appIdentifier: z.string().describe("App name or ID"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appIdentifier, env }) => {
      const { stdout } = await execModal(["app", "stop", "-y", appIdentifier], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_app_rollback",
    "Redeploy a previous version of an App.",
    {
      appIdentifier: z.string().describe("App name or ID"),
      version: z.string().optional().describe("Specific version to rollback to (e.g. 'v3')"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appIdentifier, version, env }) => {
      const args = ["app", "rollback", appIdentifier];
      if (version) args.push(version);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_app_rollover",
    "Redeploy an App to get new containers without code changes.",
    {
      appIdentifier: z.string().describe("App name or ID"),
      strategy: z.enum(["rolling", "recreate"]).optional().describe("Strategy for rollover"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appIdentifier, strategy, env }) => {
      const args = ["app", "rollover"];
      if (strategy) args.push("--strategy", strategy);
      args.push(appIdentifier);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
