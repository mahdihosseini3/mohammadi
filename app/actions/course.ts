"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createCourse(formData: FormData) {
  const title = formData.get("title") as string;
  const teacher = formData.get("teacher") as string;
  const price = Number(formData.get("price"));
  const description = formData.get("description") as string;
  const image = (formData.get("image") as string) || null;

  if (!title || !teacher || !price || !description) {
    throw new Error("همه فیلدها الزامی هستند");
  }

  await prisma.course.create({
    data: {
      title,
      teacher,
      price,
      description,
      image,
    },
  });

  revalidatePath("/");
}