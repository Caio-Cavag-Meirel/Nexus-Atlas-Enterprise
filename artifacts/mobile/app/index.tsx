import { Redirect } from "expo-router";
import { useAuth } from "@/context/auth";

export default function Index() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Redirect href="/(tabs)" />;
  return <Redirect href="/login" />;
}
