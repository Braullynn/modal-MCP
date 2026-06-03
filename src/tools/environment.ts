import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerEnvironmentTools(server: McpServer) {
  server.tool(
    "modal_env_list",
    "List all environments in the current workspace.",
    {
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ env }) => {
      const { stdout } = await execModal(["environment", "list", "--json"], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_create",
    "Create a new environment in the current workspace.",
    {
      name: z.string().describe("Name of the new environment"),
      restricted: z.boolean().optional().describe("Enable RBAC restrictions")
    },
    async ({ name, restricted }) => {
      const args = ["environment", "create"];
      if (restricted) args.push("--restricted");
      args.push(name);
      const { stdout } = await execModal(args);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_delete",
    "Delete an environment in the current workspace.",
    {
      name: z.string().describe("Name of the environment to delete")
    },
    async ({ name }) => {
      const { stdout } = await execModal(["environment", "delete", "-y", name]);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_update",
    "Update environment-level settings.",
    {
      currentName: z.string().describe("Current name of the environment"),
      newName: z.string().optional().describe("New name of the environment"),
      webSuffix: z.string().optional().describe("New web suffix")
    },
    async ({ currentName, newName, webSuffix }) => {
      const args = ["environment", "update"];
      if (newName) args.push("--set-name", newName);
      if (webSuffix !== undefined) args.push("--set-web-suffix", webSuffix);
      args.push(currentName);
      const { stdout } = await execModal(args);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_members_list",
    "List the members of a restricted Environment.",
    {
      environment: z.string().describe("Environment name")
    },
    async ({ environment }) => {
      const { stdout } = await execModal(["environment", "members", "list", "--json", environment]);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_members_update",
    "Add or update a member's role in a restricted Environment.",
    {
      environment: z.string().describe("Environment name"),
      member: z.string().describe("Member email or service user name"),
      role: z.enum(["contributor", "viewer"]).describe("Role to assign"),
      serviceUser: z.boolean().optional().describe("Treat MEMBER as a service user")
    },
    async ({ environment, member, role, serviceUser }) => {
      const args = ["environment", "members", "update", "--role", role];
      if (serviceUser) args.push("--service-user");
      args.push(environment, member);
      const { stdout } = await execModal(args);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_env_members_remove",
    "Remove a member from a restricted Environment.",
    {
      environment: z.string().describe("Environment name"),
      member: z.string().describe("Member email or service user name"),
      serviceUser: z.boolean().optional().describe("Treat MEMBER as a service user")
    },
    async ({ environment, member, serviceUser }) => {
      const args = ["environment", "members", "remove"];
      if (serviceUser) args.push("--service-user");
      args.push(environment, member);
      const { stdout } = await execModal(args);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
