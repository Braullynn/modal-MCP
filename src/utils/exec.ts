import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function execModal(args: string[], env?: string): Promise<{ stdout: string; stderr: string }> {
    const cmdArgs = [...args];
    if (env) {
        cmdArgs.push(`--env ${env}`);
    }
    
    const command = `modal ${cmdArgs.join(' ')}`;
    console.error(`[EXEC] ${command}`);

    try {
        const { stdout, stderr } = await execAsync(command, { timeout: 60000 });
        return { stdout, stderr };
    } catch (error: any) {
        throw new Error(`Command failed: ${command}\n${error.stderr || error.message}`);
    }
}
