-- Run this once in the Supabase SQL editor (Project -> SQL Editor -> New query).
-- Creates the projects table, locks it down with RLS, sets up the public image
-- bucket, and seeds it with the 4 projects that used to be hardcoded in lib/i18n.tsx.

create extension if not exists pgcrypto;

create table if not exists public.projects (
    id uuid primary key default gen_random_uuid(),
    title_en text not null default '',
    title_uz text not null default '',
    title_ru text not null default '',
    description_en text not null default '',
    description_uz text not null default '',
    description_ru text not null default '',
    tags text[] not null default '{}',
    github text not null default '',
    demo text not null default '',
    images text[] not null default '{}',
    sort_order integer not null default 0,
    created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
    on public.projects for select
    to anon, authenticated
    using (true);

drop policy if exists "Authenticated can insert projects" on public.projects;
create policy "Authenticated can insert projects"
    on public.projects for insert
    to authenticated
    with check (true);

drop policy if exists "Authenticated can update projects" on public.projects;
create policy "Authenticated can update projects"
    on public.projects for update
    to authenticated
    using (true)
    with check (true);

drop policy if exists "Authenticated can delete projects" on public.projects;
create policy "Authenticated can delete projects"
    on public.projects for delete
    to authenticated
    using (true);

-- Public bucket for admin-uploaded project screenshots.
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view project images" on storage.objects;
create policy "Public can view project images"
    on storage.objects for select
    to anon, authenticated
    using (bucket_id = 'project-images');

drop policy if exists "Authenticated can upload project images" on storage.objects;
create policy "Authenticated can upload project images"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'project-images');

drop policy if exists "Authenticated can delete project images" on storage.objects;
create policy "Authenticated can delete project images"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'project-images');

-- Seed: the 4 projects that used to live in lib/i18n.tsx, so the site looks
-- identical right after setup. Safe to skip / delete these rows afterwards.
insert into public.projects
    (title_en, title_uz, title_ru, description_en, description_uz, description_ru, tags, github, demo, images, sort_order)
values
(
    'Gennis — Education-Center SaaS',
    'Gennis — Ta''lim markazlari uchun SaaS',
    'Gennis — SaaS для образовательных центров',
    'A multi-tenant platform that automates ~70% of an education center''s work: student registration, grouping, online payments, teacher & staff management, salary handling and more. Used in production by dozens of centers.',
    'Ta''lim markazining ishini ~70% avtomatlashtiradigan multi-tenant platforma: talabalarni ro''yxatga olish, guruhlash, onlayn to''lovlar, o''qituvchi va xodimlarni boshqarish, ish haqi va boshqalar. O''nlab markazlarda production rejimida ishlatilmoqda.',
    'Мультитенантная платформа, автоматизирующая ~70% работы образовательного центра: регистрацию учеников, группировку, онлайн-оплату, управление преподавателями и персоналом, начисление зарплаты и многое другое. Используется в продакшене десятками центров.',
    array['React', 'Redux', 'Framer Motion', 'Sass'],
    'https://github.com/ikromovvv',
    'https://gennis.uz/',
    array[
        'https://www.ulug.me/static/media/gennis1.1c18c285403853eed27e.png',
        'https://www.ulug.me/static/media/gennis1.1c18c285403853eed27e.png',
        'https://www.ulug.me/static/media/gennis3.0ff9851c69a551451a59.png'
    ],
    0
),
(
    'Gennis Classroom',
    'Gennis Classroom',
    'Gennis Classroom',
    'Online learning platform offering interactive lessons and exercises across subjects (English, etc.). Built to support remote learners with structured courses, practice activities, and a rich content editor powered by Lexical.',
    'Turli fanlar (masalan, ingliz tili) bo''yicha interaktiv darslar va mashqlar taklif etuvchi onlayn ta''lim platformasi. Masofaviy o''quvchilar uchun tuzilgan kurslar, amaliy mashqlar va Lexical asosidagi boy kontent muharriri bilan qurilgan.',
    'Онлайн-платформа для обучения с интерактивными уроками и упражнениями по разным предметам (английский язык и др.). Создана для удалённых учеников со структурированными курсами, практическими заданиями и мощным редактором контента на базе Lexical.',
    array['React', 'Redux', 'GSAP', 'LEXICAL', 'Sass'],
    'https://github.com/ikromovvv',
    'https://classroom.gennis.uz/login',
    array[
        'https://www.ulug.me/static/media/classroom1.ad59dbb645e45672c85f.png',
        'https://www.ulug.me/static/media/classroom2.91543edbc3775f6f485e.png',
        'https://www.ulug.me/static/media/classroom3.e62633ce5b01adc26b29.png'
    ],
    1
),
(
    'Turon Platform',
    'Turon Platform',
    'Turon Platform',
    'An internal admin / student system for Turon School automating 60–70% of operations: registration, online payments, role-based access and other custom flows. Built with a feature-sliced architecture.',
    'Turon School uchun operatsiyalarning 60–70% ini avtomatlashtiradigan ichki admin/talaba tizimi: ro''yxatdan o''tish, onlayn to''lovlar, rolga asoslangan ruxsatlar va boshqa maxsus oqimlar. Feature-sliced arxitektura asosida qurilgan.',
    'Внутренняя система для администраторов и учеников Turon School, автоматизирующая 60–70% операций: регистрацию, онлайн-оплату, ролевой доступ и другие кастомные процессы. Построена на feature-sliced архитектуре.',
    array['React', 'Redux', 'FSD', 'GSAP', 'Sass'],
    'https://github.com/ikromovvv',
    'https://tisedu.uz/',
    array[]::text[],
    2
),
(
    'NTT — Private Education Portal',
    'NTT — Xususiy ta''lim portali',
    'NTT — Портал частного образования',
    'A platform for university applicants in Uzbekistan that lets them browse private institutions and apply directly. Ships with both Student and Admin platforms sharing a typed UI library.',
    'O''zbekistondagi abituriyentlar uchun xususiy oliy ta''lim muassasalarini ko''rib chiqish va to''g''ridan-to''g''ri hujjat topshirish imkonini beruvchi platforma. Umumiy tipli UI kutubxonasidan foydalanuvchi Talaba va Admin platformalarini o''z ichiga oladi.',
    'Платформа для абитуриентов в Узбекистане, позволяющая просматривать частные учебные заведения и подавать документы напрямую. Включает платформы для студентов и администраторов с общей типизированной UI-библиотекой.',
    array['React', 'Redux', 'FSD', 'Sass'],
    'https://github.com/ikromovvv',
    'https://xususiytalim.uz/',
    array['https://www.ulug.me/static/media/ntt.07ec8407f3995035768a.png'],
    3
);

-- ---------------------------------------------------------------------------
-- Skills section (the tech-stack grid on the homepage)
-- ---------------------------------------------------------------------------

create table if not exists public.skills (
    id uuid primary key default gen_random_uuid(),
    category text not null check (category in ('languages', 'frameworks', 'tools')),
    name text not null,
    icon_url text not null default '',
    sort_order integer not null default 0,
    created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

drop policy if exists "Public can read skills" on public.skills;
create policy "Public can read skills"
    on public.skills for select
    to anon, authenticated
    using (true);

drop policy if exists "Authenticated can insert skills" on public.skills;
create policy "Authenticated can insert skills"
    on public.skills for insert
    to authenticated
    with check (true);

drop policy if exists "Authenticated can update skills" on public.skills;
create policy "Authenticated can update skills"
    on public.skills for update
    to authenticated
    using (true)
    with check (true);

drop policy if exists "Authenticated can delete skills" on public.skills;
create policy "Authenticated can delete skills"
    on public.skills for delete
    to authenticated
    using (true);

-- Public bucket for admin-uploaded skill icons.
insert into storage.buckets (id, name, public)
values ('skill-icons', 'skill-icons', true)
on conflict (id) do nothing;

drop policy if exists "Public can view skill icons" on storage.objects;
create policy "Public can view skill icons"
    on storage.objects for select
    to anon, authenticated
    using (bucket_id = 'skill-icons');

drop policy if exists "Authenticated can upload skill icons" on storage.objects;
create policy "Authenticated can upload skill icons"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'skill-icons');

drop policy if exists "Authenticated can delete skill icons" on storage.objects;
create policy "Authenticated can delete skill icons"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'skill-icons');

-- Seed: the icons that used to be hardcoded in components/skills.tsx. They
-- point at the existing files in /public, so nothing needs to be re-uploaded.
insert into public.skills (category, name, icon_url, sort_order) values
    ('languages', 'HTML', '/HTML.svg', 0),
    ('languages', 'CSS', '/css.svg', 1),
    ('languages', 'JavaScript', '/JavaScript.svg', 2),
    ('languages', 'TypeScript', '/typescript.svg', 3),
    ('frameworks', 'React', '/React.svg', 0),
    ('frameworks', 'Next.js', '/nextjs-icon%201.svg', 1),
    ('frameworks', 'Tailwind CSS', '/tailwind.svg', 2),
    ('frameworks', 'Node.js', '/nodejs.png', 3),
    ('frameworks', 'Redux', '/redux%201.svg', 4),
    ('frameworks', 'GSAP', '/gsap.svg', 5),
    ('frameworks', 'Framer Motion', '/framer%20motion%201.svg', 6),
    ('frameworks', 'Shadcn UI', '/shadcn-ui-logo-png_seeklogo-519786.png', 7),
    ('tools', 'GitHub', '/GitHub.svg', 0),
    ('tools', 'Netlify', '/netlify-logo-png-transparent%201.svg', 1),
    ('tools', 'Figma', '/figma2.png', 2),
    ('tools', 'Vercel', '/vercel-icon.svg', 3);
