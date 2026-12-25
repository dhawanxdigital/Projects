export const formatDate = (timestamp) => {
  if (!timestamp) return "Unknown";

  // Firestore Timestamp
  if (timestamp.seconds) {
    return new Date(timestamp.seconds * 1000).toLocaleString();
  }

  // Firebase Admin Timestamp
  if (timestamp._seconds) {
    return new Date(timestamp._seconds * 1000).toLocaleString();
  }

  // Normal JS Date string
  return new Date(timestamp).toLocaleString();
};