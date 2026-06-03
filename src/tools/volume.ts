import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { execModal } from "../utils/exec.js";

export function registerVolumeTools(server: McpServer) {
  server.tool(
    "modal_volume_list",
    "List the details of all modal.Volume volumes in an Environment.",
    {
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ env }) => {
      const { stdout } = await execModal(["volume", "list", "--json"], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_create",
    "Create a named, persistent modal.Volume.",
    {
      name: z.string().describe("Name of the volume"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ name, env }) => {
      const { stdout } = await execModal(["volume", "create", name], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_delete",
    "Delete a named Volume and all of its data.",
    {
      name: z.string().describe("Name of the volume to delete"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ name, env }) => {
      const { stdout } = await execModal(["volume", "delete", "-y", name], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_ls",
    "List files and directories in a modal.Volume volume.",
    {
      volumeName: z.string().describe("Name of the volume"),
      path: z.string().optional().describe("Path within the volume"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ volumeName, path, env }) => {
      const args = ["volume", "ls", "--json", volumeName];
      if (path) args.push(path);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_put",
    "Upload a file or directory to a modal.Volume.",
    {
      volumeName: z.string().describe("Name of the volume"),
      localPath: z.string().describe("Local file or directory path"),
      remotePath: z.string().optional().describe("Destination path in the volume"),
      force: z.boolean().optional().describe("Overwrite existing files"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ volumeName, localPath, remotePath, force, env }) => {
      const args = ["volume", "put"];
      if (force) args.push("--force");
      args.push(volumeName, localPath);
      if (remotePath) args.push(remotePath);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_get",
    "Download files from a modal.Volume object.",
    {
      volumeName: z.string().describe("Name of the volume"),
      remotePath: z.string().describe("Path in the volume to download"),
      localDest: z.string().optional().describe("Local destination path (use '-' for stdout)"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ volumeName, remotePath, localDest, env }) => {
      const args = ["volume", "get", volumeName, remotePath];
      if (localDest) args.push(localDest);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_rm",
    "Delete a file or directory from a modal.Volume.",
    {
      volumeName: z.string().describe("Name of the volume"),
      remotePath: z.string().describe("Path to delete in the volume"),
      recursive: z.boolean().optional().describe("Delete directory recursively"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ volumeName, remotePath, recursive, env }) => {
      const args = ["volume", "rm"];
      if (recursive) args.push("-r");
      args.push(volumeName, remotePath);
      const { stdout } = await execModal(args, env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );

  server.tool(
    "modal_volume_rename",
    "Rename a modal.Volume.",
    {
      oldName: z.string().describe("Current name of the volume"),
      newName: z.string().describe("New name of the volume"),
      env: z.string().optional().describe("Environment to interact with")
    },
    async ({ oldName, newName, env }) => {
      const { stdout } = await execModal(["volume", "rename", "-y", oldName, newName], env);
      return { content: [{ type: "text", text: stdout }] };
    }
  );
}
