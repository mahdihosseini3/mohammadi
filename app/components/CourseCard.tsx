type Course = {
  id: number;
  title: string;
  teacher: string;
  price: number;
  description: string;
  image: string | null;
  createdAt: Date;
};

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-white rounded-xl shadow p-4">

      {course.image && (
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-40 object-cover rounded-lg mb-3"
        />
      )}

      <h3 className="font-bold text-lg">{course.title}</h3>

      <p className="text-sm text-gray-600">
        👨‍🏫 {course.teacher}
      </p>

      <p className="text-gray-500 text-sm mt-2">
        {course.description}
      </p>
      
      
  <p className="text-gray-500 text-sm mt-2">
   </p>
      
      <div className="mt-3 font-bold text-blue-600">
        💰 {course.price}
      </div>
      <div className="mt-3">
  <button
    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
  >
    ورود به دوره رایگان
  </button>
</div>

      <div className="text-xs text-gray-400 mt-1">
        {new Date(course.createdAt).toLocaleDateString()}
      </div>

    </div>
    
  );
}