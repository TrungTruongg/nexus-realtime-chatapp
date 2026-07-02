export const formatDistanceToNow = (
  date: string | Date | null | undefined
) => {
  if (!date) return "Not long ago";
  const now = new Date();
  const d = new Date(date);
  const diffInMinutes = Math.floor((now.getTime() - d.getTime()) / 60000);

  if (diffInMinutes < 1) return "now";
  if (diffInMinutes < 60)
    return `${diffInMinutes} mins ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24)
    return `${diffInHours} hours ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) return `${diffInDays} days ago`;

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12)
    return `${diffInMonths} months ago`;

  const diffInYears = Math.floor(diffInMonths / 12);  
  return `${diffInYears} years ago`;
};

export const formatLastLogin = (
  lastLogin: string | null | undefined,
) => {
  const distance = formatDistanceToNow(lastLogin);
  if (distance === "now") return "Active now";
  return `Active ${distance}`;
};
