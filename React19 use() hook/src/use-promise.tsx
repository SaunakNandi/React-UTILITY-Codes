import { Suspense, use, useMemo } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface UserProfile {
  id: string;
  name: string;
  role: string;
}

interface ProfileCardProps {
  profilePromise: Promise<UserProfile>;
}
function fetchUserProfile(userId: string): Promise<UserProfile> {
  return fetch(`/api/users/${userId}`).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch profile");
    return res.json();
  });
}

// ✅ Child unwraps the resolved data synchronously—zero useEffect or loading state!
const ProfileCard = ({ profilePromise }: ProfileCardProps) => {
  // ❌ NEVER do `use(fetchUserProfile(userId))` inline here—creates a new Promise every render -> infinite loop!
  const profile = use(profilePromise);

  return (
    <div className="card">
      <h3>👤 {profile.name}</h3>
      <p>Role: {profile.role}</p>
    </div>
  );
};

// ✅ Parent provides a stable, cached Promise (or passes one down from a Server Component)
export function UserProfileContainer({ userId }: { userId: string }) {
  const stablePromise = useMemo(() => fetchUserProfile(userId), [userId]);

  return (
    <ErrorBoundary fallback={<p>🚨 Could not load user profile.</p>}>
      <Suspense fallback={<p>⏳ Loading profile...</p>}>
        <ProfileCard profilePromise={stablePromise} />
      </Suspense>
    </ErrorBoundary>
  );
}
