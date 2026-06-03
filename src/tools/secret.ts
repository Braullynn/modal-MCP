import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerSecretTools(server: McpServer) {
  server.tool(
    "modal_secret_list",
    "List your published secrets.",
    {
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ env }) => {
      const { stdout } = await execModal(["secret", "list", "--json"], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_secret_create",
    "Create a new secret.",
    {
      name: z.string().describe("Name of the secret"),
      keyValues: z.array(z.string()).optional().describe("List of KEY=VALUE strings"),
      force: z.boolean().optional().describe("Overwrite if already exists"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ name, keyValues, force, env }) => {
      const args = ["secret", "create"];
      if (force) args.push("--force");
      args.push(name);
      if (keyValues && keyValues.length > 0) {
        args.push(...keyValues);
      }
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_secret_delete",
    "Delete a named Secret.",
    {
      name: z.string().describe("Name of the secret to delete"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ name, env }) => {
      const { stdout } = await execModal(["secret", "delete", "-y", name], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
