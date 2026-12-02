-- ---------------------------------------------------------------------------
-- Experience section (the "Where I've Worked" job tabs on the homepage)
-- Full, self-contained seed: table + all 6 entries in one run.
-- NOTE: the `delete` below wipes existing jobs so re-running never duplicates.
--       Any edits you made in /admin -> Experience will be reset by this file.
-- ---------------------------------------------------------------------------

create table if not exists public.jobs (
    id uuid primary key default gen_random_uuid(),
    company text not null default '',
    url text not null default '',
    position_en text not null default '',
    position_uz text not null default '',
    position_ru text not null default '',
    period_en text not null default '',
    period_uz text not null default '',
    period_ru text not null default '',
    points_en text[] not null default '{}',
    points_uz text[] not null default '{}',
    points_ru text[] not null default '{}',
    sort_order integer not null default 0,
    created_at timestamptz not null default now()
);

alter table public.jobs enable row level security;

drop policy if exists "Public can read jobs" on public.jobs;
create policy "Public can read jobs"
    on public.jobs for select
    to anon, authenticated
    using (true);

drop policy if exists "Authenticated can insert jobs" on public.jobs;
create policy "Authenticated can insert jobs"
    on public.jobs for insert
    to authenticated
    with check (true);

drop policy if exists "Authenticated can update jobs" on public.jobs;
create policy "Authenticated can update jobs"
    on public.jobs for update
    to authenticated
    using (true)
    with check (true);

drop policy if exists "Authenticated can delete jobs" on public.jobs;
create policy "Authenticated can delete jobs"
    on public.jobs for delete
    to authenticated
    using (true);

-- Clean reseed so the list is always exactly these 6 entries.
delete from public.jobs;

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
    0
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
    1
),
(
    'Gennis', 'https://gennis.uz/',
    'Frontend Developer', 'Frontend dasturchi', 'Frontend-разработчик',
    'Jan 2024 — Present', '2024-yil yanvar — hozirgi kungacha', 'Январь 2024 — по настоящее время',
    array[
        'Built and maintain a multi-tenant education-management SaaS used by dozens of learning centers across Uzbekistan, automating ~70% of administrative work.',
        'Architected the student-facing classroom platform with React, Redux Toolkit and GSAP, delivering interactive lesson flows with smooth, performant animations.',
        'Drove the migration of the codebase to a Feature-Sliced Design (FSD) architecture, reducing duplicated logic and onboarding time for new contributors.',
        'Collaborated daily with backend engineers, designers and QA to ship features end-to-end on a weekly release cadence.'
    ],
    array[
        'O''zbekiston bo''ylab o''nlab o''quv markazlari foydalanadigan multi-tenant ta''lim boshqaruvi SaaS platformasini qurdim va qo''llab-quvvatlayman, bu esa ma''muriy ishlarning ~70% ini avtomatlashtiradi.',
        'React, Redux Toolkit va GSAP yordamida talabalar uchun sinf platformasini arxitektura qildim, silliq va unumli animatsiyalar bilan interaktiv dars oqimlarini yaratdim.',
        'Kodni Feature-Sliced Design (FSD) arxitekturasiga ko''chirishga boshchilik qildim, bu takrorlanuvchi logikani va yangi hamkasblarning loyihaga tez kirishishini yaxshiladi.',
        'Backend muhandislari, dizaynerlar va QA bilan har kuni hamkorlik qilib, haftalik chiqarish sur''atida funksiyalarni to''liq yetkazib berdim.'
    ],
    array[
        'Разработал и поддерживаю мультитенантный SaaS-сервис для управления учебными центрами, которым пользуются десятки образовательных центров по всему Узбекистану, автоматизируя ~70% административной работы.',
        'Спроектировал платформу для учеников на React, Redux Toolkit и GSAP, реализовав интерактивные сценарии уроков с плавными и производительными анимациями.',
        'Возглавил миграцию кодовой базы на архитектуру Feature-Sliced Design (FSD), сократив дублирование логики и время адаптации новых разработчиков.',
        'Ежедневно сотрудничал с backend-инженерами, дизайнерами и QA, выпуская функциональность полным циклом с еженедельной периодичностью релизов.'
    ],
    2
),
(
    'Turon School', 'https://tisedu.uz/',
    'Frontend Developer', 'Frontend dasturchi', 'Frontend-разработчик',
    'May 2023 — Dec 2023', '2023-yil may — dekabr', 'Май 2023 — Декабрь 2023',
    array[
        'Developed Turon Platform — an internal admin / student system that automated 60–70% of school operations including registration and online payments.',
        'Implemented the design system and reusable component library on top of React + Sass, keeping pages visually consistent and easy to extend.',
        'Optimized initial load and route-level code splitting, dropping time-to-interactive on key pages by ~40%.'
    ],
    array[
        'Turon Platform — maktabning 60–70% operatsiyalarini, jumladan ro''yxatdan o''tish va onlayn to''lovlarni avtomatlashtiradigan ichki admin/talaba tizimini ishlab chiqdim.',
        'React + Sass asosida dizayn tizimi va qayta ishlatiladigan komponentlar kutubxonasini joriy qildim, bu sahifalarni vizual jihatdan izchil va kengaytirish oson qildi.',
        'Boshlang''ich yuklanish va route darajasidagi code splitting''ni optimallashtirib, asosiy sahifalarda interaktivlikka o''tish vaqtini ~40% ga qisqartirdim.'
    ],
    array[
        'Разработал Turon Platform — внутреннюю систему для админов и учеников, автоматизирующую 60–70% операций школы, включая регистрацию и онлайн-оплату.',
        'Внедрил дизайн-систему и библиотеку переиспользуемых компонентов на базе React + Sass, обеспечив визуальную согласованность и лёгкое расширение страниц.',
        'Оптимизировал первоначальную загрузку и code splitting на уровне маршрутов, сократив время до интерактивности на ключевых страницах примерно на 40%.'
    ],
    3
),
(
    'NTT', 'https://xususiytalim.uz/',
    'Frontend Developer (Contract)', 'Frontend dasturchi (Shartnoma)', 'Frontend-разработчик (контракт)',
    'Aug 2022 — Apr 2023', '2022-yil avgust — 2023-yil aprel', 'Август 2022 — Апрель 2023',
    array[
        'Delivered both the applicant and admin platforms for NTT (Nodavlat ta''lim tashkilotlari) — a portal university applicants use to discover and apply to private institutions.',
        'Owned the complete frontend stack: routing, state management, forms, validation and integration with REST APIs.',
        'Translated Figma designs into pixel-precise responsive UIs across desktop and mobile.'
    ],
    array[
        'NTT (Nodavlat ta''lim tashkilotlari) uchun ariza beruvchilar va admin platformalarini yetkazib berdim — bu portal orqali abituriyentlar xususiy o''quv muassasalarini topib, hujjat topshiradi.',
        'Butun frontend stekiga javobgar bo''ldim: routing, state boshqaruvi, formalar, validatsiya va REST API bilan integratsiya.',
        'Figma dizaynlarini desktop va mobil qurilmalar uchun piksel-aniq responsive interfeyslarga aylantirdim.'
    ],
    array[
        'Реализовал платформы для абитуриентов и администраторов NTT (Nodavlat ta''lim tashkilotlari) — портала, через который абитуриенты находят и подают документы в частные вузы.',
        'Отвечал за весь frontend-стек: маршрутизацию, управление состоянием, формы, валидацию и интеграцию с REST API.',
        'Переводил дизайны из Figma в точные до пикселя адаптивные интерфейсы для десктопа и мобильных устройств.'
    ],
    4
),
(
    'Freelance', '',
    'Frontend Developer', 'Frontend dasturchi', 'Frontend-разработчик',
    '2021 — 2022', '2021 — 2022', '2021 — 2022',
    array[
        'Built marketing sites and small dashboards for local businesses using HTML, CSS, JavaScript and React.',
        'Acted as the sole developer on most projects — gathering requirements, prototyping, building and deploying to Netlify / Vercel.'
    ],
    array[
        'HTML, CSS, JavaScript va React yordamida mahalliy bizneslar uchun marketing saytlari va kichik dashboardlar yaratdim.',
        'Ko''pgina loyihalarda yagona dasturchi sifatida ishladim — talablarni yig''ish, prototiplashtirish, qurish va Netlify/Vercel''ga joylashtirish.'
    ],
    array[
        'Создавал маркетинговые сайты и небольшие дашборды для локального бизнеса на HTML, CSS, JavaScript и React.',
        'Работал единственным разработчиком в большинстве проектов — от сбора требований и прототипирования до разработки и деплоя на Netlify / Vercel.'
    ],
    5
);
