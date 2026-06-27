import { prisma } from "@/lib/prisma";
import { courses as staticCourses } from "@/app/data/courses";

const staticCoursesAsDb = staticCourses.map((course) => ({
  id: course.id,
  title: course.title,
  teacher: "تیم آموزشی لیا",
  price: 0,
  description: course.description,
  image: course.image,
  createdAt: new Date(),
}));

export async function getCourses() {
  try {
    const dbCourses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
    });

    if (dbCourses.length > 0) {
      return dbCourses;
    }
  } catch (error) {
    console.error("Failed to fetch courses from database:", error);
  }

  return staticCoursesAsDb;
}
