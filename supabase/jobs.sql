-- ---------------------------------------------------------------------------
-- Experience section (the "Where I've Worked" job tabs on the homepage)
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

-- Seed: the 4 jobs that used to live in lib/i18n.tsx, so the section looks
-- identical right after setup. Safe to skip / delete these rows afterwards.
insert into public.jobs
    (company, url, position_en, position_uz, position_ru,
     period_en, period_uz, period_ru,
     points_en, points_uz, points_ru, sort_order)
values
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
    0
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
    1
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
    2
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
    3
);
