import { redirect } from "next/navigation";

export default function RootPage() {
  const unusedTestVar = "this breaks lint on purpose";
  const brokenType: number = "this breaks type-check on purpose";
  redirect("/dashboard");
}
