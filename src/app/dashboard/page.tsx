import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { listUserThreads } from "@/lib/services/chat.service";
import { listWorkspaceChannelStates } from "@/lib/services/integration.service";
import { ensureUserWorkspace } from "@/lib/services/workspace.service";
import { ChatWorkspace } from "@/components/chat/ChatWorkspace";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/");
  }

  const workspace = await ensureUserWorkspace({
    userEmail: session.user.email,
    userName: session.user.name ?? undefined,
  });

  const [initialThreads, initialChannels] = await Promise.all([
    listUserThreads(session.user.email),
    listWorkspaceChannelStates(workspace.id),
  ]);

  return (
    <ChatWorkspace
      userName={session.user.name || session.user.email.split("@")[0]}
      userEmail={session.user.email}
      initialWorkspace={workspace}
      initialThreads={initialThreads}
      initialChannels={initialChannels}
    />
  );
}
