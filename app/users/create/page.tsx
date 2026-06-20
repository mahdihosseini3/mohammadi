import { createUser } from "./actions";

export default function CreateUserPage() {
  return (
    <form action={createUser}>
      <input
        name="name"
        placeholder="نام"
      />

      <input
        name="email"
        placeholder="ایمیل"
      />

      <button type="submit">
        ثبت کاربر
      </button>
    </form>
  );
}