-- Run in Supabase SQL Editor (New query -> paste -> Run).
-- Adds the 2 new government projects (Yoshlar agentligi CRM, Mahalla platformasi).
-- github / demo / images left empty on purpose — fill them from the admin panel.
-- Dollar-quoting ($$...$$) is used so apostrophes don't need escaping.

insert into public.projects
    (title_en, title_uz, title_ru,
     description_en, description_uz, description_ru,
     tags, github, demo, images, sort_order)
values
(
    $$Yoshlar Agentligi — Monitoring CRM$$,
    $$Yoshlar agentligi — monitoring CRM$$,
    $$Агентство по делам молодёжи — CRM мониторинга$$,
    $$A monitoring CRM for the Youth Agency covering all 14 districts of the Tashkent region. The frontend is built with Next.js 16, React 19 and Tailwind; the backend with FastAPI, async SQLAlchemy and PostgreSQL. The system provides separate dashboards for 5 user roles (admin, director, organization director, responsible officer, moderator) and tracks youth programs across every district.$$,
    $$Toshkent viloyatining barcha 14 tumanini qamrab oluvchi Yoshlar agentligi monitoring CRM tizimi. Old qism Next.js 16, React 19 va Tailwind'da, orqa qism esa FastAPI, async SQLAlchemy va PostgreSQL'da qurilgan. Tizim 5 xil foydalanuvchi roli uchun (admin, direktor, tashkilot direktori, mas'ul hodim, moderator) alohida boshqaruv paneliga ega bo'lib, tumanlar bo'yicha yoshlar dasturlarini kuzatib boradi.$$,
    $$CRM-система мониторинга для Агентства по делам молодёжи, охватывающая все 14 районов Ташкентской области. Фронтенд построен на Next.js 16, React 19 и Tailwind, бэкенд — на FastAPI, async SQLAlchemy и PostgreSQL. Система предоставляет отдельные панели для 5 ролей пользователей (админ, директор, директор организации, ответственный сотрудник, модератор) и отслеживает молодёжные программы по районам.$$,
    array['Next.js', 'FastAPI', 'PostgreSQL', 'CRM', 'Monitoring', 'React'],
    '',
    '',
    array[]::text[],
    4
),
(
    $$Mahalla Development Platform$$,
    $$Mahalla rivojlanish platformasi$$,
    $$Платформа развития махаллей$$,
    $$A digital platform for the Tashkent regional government to analyze and manage the socio-economic status of 883 mahallas. Mahallas are classified into red/yellow/green tiers, responsible officers are assigned from the regional down to the mahalla level, projects are financed through banks, credit and leasing, and results are tracked via photos and geolocation. It includes an AI-based project generator, a crop recommendation system, a voice assistant and a real-time analytics & monitoring module.$$,
    $$Toshkent viloyati hokimligining 883 mahallaning ijtimoiy-iqtisodiy holatini tahlil qilish va boshqarish uchun raqamli platformasi. Mahallalar qizil/sariq/yashil toifalarga bo'linadi, viloyatdan mahalla darajasigacha mas'ullar tayinlanadi, loyihalar bank, kredit va lizing orqali moliyalashtiriladi, natijalar esa foto va geolokatsiya orqali kuzatiladi. Tizimda sun'iy intellekt asosida loyiha generatori, ekin tavsiya tizimi, ovozli yordamchi va real vaqtdagi tahliliy-monitoring moduli mavjud.$$,
    $$Цифровая платформа хокимията Ташкентской области для анализа и управления социально-экономическим состоянием 883 махаллей. Махалли делятся на красную/жёлтую/зелёную категории, ответственные назначаются от областного до махаллинского уровня, проекты финансируются через банки, кредиты и лизинг, а результаты отслеживаются с помощью фото и геолокации. В системе есть AI-генератор проектов, система рекомендаций по посевам, голосовой помощник и модуль аналитики-мониторинга в реальном времени.$$,
    array['AI', 'Monitoring', 'Government', 'Geolocation', 'Analytics', 'Next.js', 'FastAPI', 'CRM', 'React'],
    '',
    '',
    array[]::text[],
    5
);
