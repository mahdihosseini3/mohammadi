import { createCourse } from "@/app/actions/course";

export default function CreateCoursePage() {
  return (
    <div style={{ padding: 20 }}>
      <h1>ساخت کورس جدید</h1>

      <form action={createCourse}>
        <input name="title" placeholder="عنوان دوره" />
        <br />

        <input name="teacher" placeholder="نام استاد" />
        <br />

        <input name="price" type="number" placeholder="قیمت" />
        <br />

        <textarea name="description" placeholder="توضیحات" />
        <br />

        {/* 👇 تصویر (اختیاری) */}
        <input name="image" placeholder="لینک تصویر (اختیاری)" />
        <br />

        <button type="submit">ساخت دوره</button>
      </form>
    </div>
  );
}