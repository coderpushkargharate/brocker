import { getCurrentUser } from "@/lib/auth";
import { readDB } from "@/lib/db";
import { hiddenNav } from "@/lib/nav";
import { HeaderClient } from "./HeaderClient";

export async function Header() {
  const user = await getCurrentUser();
  const db = await readDB();
  const unread = user ? db.notifications.filter((n) => n.userId === user.id && !n.read).length : 0;
  return <HeaderClient user={user ? { name: user.name, role: user.role, avatar: user.avatar } : null} unread={unread} hidden={hiddenNav(db)} />;
}
