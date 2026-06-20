// app/data/courses.ts
export interface Course {
  id: number;
  title: string;
  description: string;
  level: 'مبتدی' | 'متوسط' | 'پیشرفته';
  image: string;
  duration: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: 'انگلیسی عمومی',
    description: 'یادگیری اصول اولیه زبان انگلیسی برای مکالمه روزمره.',
    level: 'مبتدی',
    image: '/images/english.jpg',
    duration: '۱۲ هفته',
  },
  {
    id: 2,
    title: 'آلمانی مقدماتی',
    description: 'شروع یادگیری زبان آلمانی از صفر تا صد.',
    level: 'مبتدی',
    image:'/images/alman.png',
    duration: '۱۰ هفته',
  },
  {
    id: 3,
    title: 'فرانسوی پیشرفته',
    description: 'تقویت مهارت‌های زبان فرانسوی برای اهداف آکادمیک و کاری.',
    level: 'پیشرفته',
    image: '/images/farance.jpg',
    duration: '۱۶ هفته',
  },
  {
    id: 4,
    title: 'اسپانیایی مکالمه',
    description: 'تمرکز بر مهارت‌های گفتاری زبان اسپانیایی.',
    level: 'متوسط',
    image: '/images/espania.jpg',
    duration: '۸ هفته',
  },
];
