export const isAdmin = (user) =>
  !!user && user.$id === process.env.NEXT_PUBLIC_APPWRITE_ADMIN_USER_ID;
