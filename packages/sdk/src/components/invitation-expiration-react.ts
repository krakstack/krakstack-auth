import { useEffect, useState } from "react";

export const useInvitationTime = (invitations: readonly { expiresAt: Date | string }[]) => {
  const [now, setNow] = useState(Date.now);
  let nextExpiration = Infinity;
  for (const { expiresAt } of invitations) {
    const expiry = new Date(expiresAt).getTime();
    if (expiry > now && expiry < nextExpiration) nextExpiration = expiry;
  }
  useEffect(() => {
    if (!Number.isFinite(nextExpiration)) return;
    const timeout = setTimeout(
      () => setNow(Date.now()),
      Math.min(Math.max(0, nextExpiration - Date.now()), 2_147_483_647),
    );
    return () => clearTimeout(timeout);
  }, [nextExpiration, now]);
  return now;
};
