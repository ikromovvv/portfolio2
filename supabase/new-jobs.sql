-- Run in Supabase SQL Editor (New query -> paste -> Run).
-- Adds the 2 government platforms as new Experience (jobs) entries.
-- sort_order -2 / -1 puts them ABOVE Gennis (most recent first).
-- Edit period / order later from /admin -> Experience.

insert into public.jobs
    (company, url, position_en, position_uz, position_ru,
     period_en, period_uz, period_ru,
     points_en, points_uz, points_ru, sort_order)
values
(
    'Yoshlar Agentligi', '',
    'Full-Stack Developer', 'Full-Stack dasturchi', 'Full-Stack-разработчик',
    '2025 — Present', '2025 — hozirgi kungacha', '2025 — по настоящее время',
    array[
        $$Built a monitoring CRM for the Youth Agency covering all 14 districts of the Tashkent region.$$,
        $$Developed the frontend with Next.js 16, React 19 and Tailwind, and the backend with FastAPI, async SQLAlchemy and PostgreSQL.$$,
        $$Created separate dashboards for 5 user roles (admin, director, organization director, responsible officer, moderator).$$,
        $$Implemented a real-time module to track and analyze youth programs across every district.$$
    ],
    array[
        $$Toshkent viloyatining barcha 14 tumanini qamrab oluvchi Yoshlar agentligi uchun monitoring CRM tizimini ishlab chiqdim.$$,
        $$Old qismni Next.js 16, React 19 va Tailwind, orqa qismni FastAPI, async SQLAlchemy va PostgreSQL asosida qurdim.$$,
        $$5 xil foydalanuvchi roli (admin, direktor, tashkilot direktori, mas'ul hodim, moderator) uchun alohida boshqaruv panellarini yaratdim.$$,
        $$Tumanlar bo'yicha yoshlar dasturlarini real vaqtda kuzatish va tahlil qilish modulini joriy qildim.$$
    ],
    array[
        $$Разработал CRM-систему мониторинга для Агентства по делам молодёжи, охватывающую все 14 районов Ташкентской области.$$,
        $$Построил фронтенд на Next.js 16, React 19 и Tailwind, бэкенд — на FastAPI, async SQLAlchemy и PostgreSQL.$$,
        $$Создал отдельные панели управления для 5 ролей пользователей (админ, директор, директор организации, ответственный сотрудник, модератор).$$,
        $$Внедрил модуль мониторинга и анализа молодёжных программ по районам в реальном времени.$$
    ],
    -2
),
(
    'Mahalla Platform', '',
    'Full-Stack Developer', 'Full-Stack dasturchi', 'Full-Stack-разработчик',
    '2025 — Present', '2025 — hozirgi kungacha', '2025 — по настоящее время',
    array[
        $$Built a digital platform for the Tashkent regional government to analyze the socio-economic status of 883 mahallas.$$,
        $$Developed a red/yellow/green tiering system and role assignment from the regional down to the mahalla level.$$,
        $$Integrated an AI-based project generator, a crop recommendation system and a voice assistant.$$,
        $$Built financing flows via banks, credit and leasing, with results tracked through photos and geolocation.$$
    ],
    array[
        $$Toshkent viloyati hokimligi uchun 883 mahallaning ijtimoiy-iqtisodiy holatini tahlil qiluvchi raqamli platforma yaratdim.$$,
        $$Mahallalarni qizil/sariq/yashil toifalarga ajratish va viloyatdan mahalla darajasigacha mas'ullar tayinlash tizimini ishlab chiqdim.$$,
        $$Sun'iy intellekt asosida loyiha generatori, ekin tavsiya tizimi va ovozli yordamchini integratsiya qildim.$$,
        $$Loyihalarni bank, kredit va lizing orqali moliyalashtirish hamda foto va geolokatsiya orqali natijalarni kuzatish modulini qurdim.$$
    ],
    array[
        $$Создал цифровую платформу для хокимията Ташкентской области для анализа социально-экономического состояния 883 махаллей.$$,
        $$Разработал систему категорий (красная/жёлтая/зелёная) и назначения ответственных от областного до махаллинского уровня.$$,
        $$Интегрировал AI-генератор проектов, систему рекомендаций по посевам и голосового помощника.$$,
        $$Реализовал финансирование через банки, кредиты и лизинг с отслеживанием результатов через фото и геолокацию.$$
    ],
    -1
);
