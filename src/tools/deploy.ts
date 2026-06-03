import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerDeployTools(server: McpServer) {
  server.tool(
    "modal_deploy",
    "Deploy a Modal application.",
    {
      appRef: z.string().describe("Path to script or module (e.g. my_script.py)"),
      name: z.string().optional().describe("Name of the deployment"),
      tag: z.string().optional().describe("Tag the deployment with a version"),
      strategy: z.enum(["rolling", "recreate"]).optional().describe("Deployment strategy"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appRef, name, tag, strategy, env }) => {
      const args = ["deploy"];
      if (name) args.push("--name", name);
      if (tag) args.push("--tag", tag);
      if (strategy) args.push("--strategy", strategy);
      args.push(appRef);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_run",
    "Run a Modal function or local entrypoint.",
    {
      appRef: z.string().describe("Path to script or module (e.g. my_script.py)"),
      detach: z.boolean().optional().describe("Run the app in detached mode"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ appRef, detach, env }) => {
      const args = ["run"];
      if (detach) args.push("--detach");
      args.push(appRef);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
