import { createPost } from "./actions";

export default function CreatePostPage() {
  return (
    <div>
      <h1>ساخت پست جدید</h1>

      <form action={createPost} className="flex flex-col gap-3">
        <input
          name="title"
          placeholder="عنوان"
          className="border p-2"
        />

        <textarea
          name="content"
          placeholder="محتوا"
          className="border p-2"
        />

        <button className="bg-green-500 text-white p-2">
          ذخیره
        </button>
      </form>
    </div>
  );
}