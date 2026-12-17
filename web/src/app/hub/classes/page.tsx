import { redirect } from "next/navigation";
import { enrolledCourse } from "@/lib/sample-data/hub";

/** "My classes" opens the student's current enrolled course. */
export default function MyClassesPage() {
  redirect(`/hub/classes/${enrolledCourse.slug}`);
}
