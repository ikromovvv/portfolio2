import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

export type Lang = "en" | "uz" | "ru"

export const LANGS: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "uz", label: "UZ" },
    { code: "ru", label: "RU" },
]

export interface Job {
    company: string
    url?: string
    position: string
    period: string
    points: string[]
}

export interface ProjectItem {
    title: string
    description: string
    tags: string[]
    github: string
    demo: string
    image: string[]
}

export interface SkillCategory {
    id: "languages" | "frameworks" | "tools"
    label: string
}

export interface Dictionary {
    nav: {
        about: string
        experience: string
        skills: string
        projects: string
        contact: string
        resume: string
        menuToggle: string
        home: string
        menuLabel: string
        skipToContent: string
    }
    loader: {
        tagline: string
        status: string
    }
    hero: {
        greeting: string
        name: string
        tagline: string
        description: string
        company: string
        cta: string
    }
    about: {
        number: string
        heading: string
        p1: string
        p2: string
        eduCenters: string
        classrooms: string
        govProjects: string
        p3: string
        name: string
    }
    experience: {
        number: string
        heading: string
    }
    jobs: Job[]
    skills: {
        number: string
        heading: string
        subtitle: string
        categories: SkillCategory[]
    }
    projects: {
        number: string
        heading: string
        subtitle: string
        featuredLabel: string
        detailsAria: string
        githubAria: string
        liveAria: string
        modalTagsHeading: string
        backToProjects: string
        projectLabel: string
        overviewHeading: string
        galleryHeading: string
        linksHeading: string
        prevProject: string
        nextProject: string
        notFound: string
    }
    contact: {
        number: string
        heading: string
        subtitle: string
        emailLabel: string
        telegramLabel: string
        locationLabel: string
        locationValue: string
        formHeading: string
        formSubtitle: string
        nameLabel: string
        namePlaceholder: string
        emailFieldLabel: string
        emailPlaceholder: string
        usernameLabel: string
        phoneLabel: string
        messageLabel: string
        messagePlaceholder: string
        submit: string
        submitting: string
        successMessage: string
        errorMessage: string
        rateLimitedMessage: string
        usernameErrors: {
            min: string
            max: string
            chars: string
            edge: string
            double: string
        }
    }
    footer: {
        credit: string
        stack: string
        rights: string
    }
}

const en: Dictionary = {
    nav: {
        about: "About",
        experience: "Experience",
        skills: "Skills",
        projects: "Work",
        contact: "Contact",
        resume: "Resume",
        menuToggle: "Toggle menu",
        home: "Home",
        menuLabel: "Main menu",
        skipToContent: "Skip to content",
    },
    loader: {
        tagline: "Preparing the experience…",
        status: "Loading",
    },
    hero: {
        greeting: "Hi, my name is",
        name: "Sardor Ikromov.",
        tagline: "I build fast, friendly web apps.",
        description:
            "I'm a Frontend Developer with 3+ years of experience turning ideas into fast, accessible and scalable web apps with React, Next.js and TypeScript. At {{company}}, I build platforms that education centers and government organizations rely on every day.",
        company: "Gennis",
        cta: "Check out my work",
    },
    about: {
        number: "01.",
        heading: "About Me",
        p1: "Hi! I'm Sardor, a web developer. I got hooked on web development in 2021, when I built my first website by hand — putting a page together from scratch with HTML and CSS taught me a lot.",
        p2: "Since then I've been building platforms that real people use every day, for {{edu}}, {{classrooms}} and {{gov}} across Uzbekistan. Today my focus is on fast, accessible products that are ready to grow.",
        eduCenters: "education centers",
        classrooms: "online classrooms",
        govProjects: "government organizations",
        p3: "Technologies I've been working with lately:",
        name: "Sardor Ikromov",
    },
    experience: {
        number: "02.",
        heading: "Where I've Worked",
    },
    jobs: [
        {
            company: "Gennis",
            url: "https://gennis.uz/",
            position: "Frontend Developer",
            period: "Jan 2024 — Present",
            points: [
                "Built and maintain a multi-tenant education-management SaaS used by dozens of learning centers across Uzbekistan, automating ~70% of administrative work.",
                "Architected the student-facing classroom platform with React, Redux Toolkit and GSAP, delivering interactive lesson flows with smooth, performant animations.",
                "Drove the migration of the codebase to a Feature-Sliced Design (FSD) architecture, reducing duplicated logic and onboarding time for new contributors.",
                "Collaborated daily with backend engineers, designers and QA to ship features end-to-end on a weekly release cadence.",
            ],
        },
        {
            company: "Turon School",
            url: "https://tisedu.uz/",
            position: "Frontend Developer",
            period: "May 2023 — Dec 2023",
            points: [
                "Developed Turon Platform — an internal admin / student system that automated 60–70% of school operations including registration and online payments.",
                "Implemented the design system and reusable component library on top of React + Sass, keeping pages visually consistent and easy to extend.",
                "Optimized initial load and route-level code splitting, dropping time-to-interactive on key pages by ~40%.",
            ],
        },
        {
            company: "NTT",
            url: "https://xususiytalim.uz/",
            position: "Frontend Developer (Contract)",
            period: "Aug 2022 — Apr 2023",
            points: [
                "Delivered both the applicant and admin platforms for NTT (Nodavlat ta'lim tashkilotlari) — a portal university applicants use to discover and apply to private institutions.",
                "Owned the complete frontend stack: routing, state management, forms, validation and integration with REST APIs.",
                "Translated Figma designs into pixel-precise responsive UIs across desktop and mobile.",
            ],
        },
        {
            company: "Freelance",
            position: "Frontend Developer",
            period: "2021 — 2022",
            points: [
                "Built marketing sites and small dashboards for local businesses using HTML, CSS, JavaScript and React.",
                "Acted as the sole developer on most projects — gathering requirements, prototyping, building and deploying to Netlify / Vercel.",
            ],
        },
    ],
    skills: {
        number: "03.",
        heading: "My Skills",
        subtitle: "Technologies and tools I work with",
        categories: [
            { id: "languages", label: "Languages" },
            { id: "frameworks", label: "Frameworks & Libraries" },
            { id: "tools", label: "Tools" },
        ],
    },
    projects: {
        number: "04.",
        heading: "Some Things I've Built",
        subtitle: "A selection of projects I've shipped recently",
        featuredLabel: "Featured Project",
        detailsAria: "More details",
        githubAria: "GitHub",
        liveAria: "Live",
        modalTagsHeading: "Frameworks & Languages",
        backToProjects: "Back to projects",
        projectLabel: "Project",
        overviewHeading: "Overview",
        galleryHeading: "Screenshots",
        linksHeading: "Links",
        prevProject: "Previous project",
        nextProject: "Next project",
        notFound: "Project not found",
    },
    contact: {
        number: "05.",
        heading: "Get In Touch",
        subtitle:
            "I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
        emailLabel: "Email",
        telegramLabel: "Telegram username",
        locationLabel: "Location",
        locationValue: "Tashkent, Uzbekistan",
        formHeading: "Send me a message",
        formSubtitle: "Fill out the form below and I'll get back to you as soon as possible.",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailFieldLabel: "Email",
        emailPlaceholder: "your.email@example.com",
        usernameLabel: "Telegram Username",
        phoneLabel: "Phone Number",
        messageLabel: "Message",
        messagePlaceholder: "Your message...",
        submit: "Send Message",
        submitting: "Sending...",
        successMessage: "Message sent successfully!",
        errorMessage: "Something went wrong. Please try again.",
        rateLimitedMessage: "You've sent several messages in a row. Please try again in a few minutes.",
        usernameErrors: {
            min: "Username must be at least 5 characters",
            max: "Username must not exceed 32 characters",
            chars: "Username can only contain letters, numbers and underscores",
            edge: "Username cannot start or end with an underscore",
            double: "Username cannot contain consecutive underscores",
        },
    },
    footer: {
        credit: "Designed & Built by Sardor Ikromov",
        stack: "Built with React, TypeScript, Tailwind CSS & GSAP",
        rights: "All rights reserved.",
    },
}

const uz: Dictionary = {
    nav: {
        about: "Men haqimda",
        experience: "Tajriba",
        skills: "Ko'nikmalar",
        projects: "Loyihalar",
        contact: "Aloqa",
        resume: "Rezyume",
        menuToggle: "Menyuni ochish/yopish",
        home: "Bosh sahifa",
        menuLabel: "Asosiy menyu",
        skipToContent: "Kontentga o'tish",
    },
    loader: {
        tagline: "Tajriba tayyorlanmoqda…",
        status: "Yuklanmoqda",
    },
    hero: {
        greeting: "Salom, mening ismim",
        name: "Sardor Ikromov.",
        tagline: "Tez va qulay veb-ilovalar yarataman.",
        description:
            "3 yildan ortiq tajribaga ega Frontend dasturchiman. React, Next.js va TypeScript yordamida g'oyalarni tez ishlaydigan, qulay va o'sishga tayyor veb-ilovalarga aylantiraman. Hozir {{company}} jamoasida ta'lim markazlari va davlat tashkilotlari har kuni foydalanadigan platformalarni ishlab chiqyapman.",
        company: "Gennis",
        cta: "Loyihalarimni ko'rish",
    },
    about: {
        number: "01.",
        heading: "Men haqimda",
        p1: "Salom! Men Sardor, veb-dasturchiman. Veb-dasturlashga 2021-yilda birinchi saytimni o'zim yasab ko'rganimda qiziqib qolganman: sahifani noldan HTML va CSS bilan yig'ish menga juda ko'p narsani o'rgatdi.",
        p2: "O'shandan beri O'zbekistondagi {{edu}}, {{classrooms}} va {{gov}} uchun har kuni real foydalanuvchilar ishlatadigan platformalar yaratib kelyapman. Bugun asosiy e'tiborim — tez ishlaydigan, hamma uchun qulay va o'sishga tayyor mahsulotlarda.",
        eduCenters: "ta'lim markazlari",
        classrooms: "onlayn sinflar",
        govProjects: "davlat tashkilotlari",
        p3: "So'nggi paytlarda ko'proq ishlatayotgan texnologiyalarim:",
        name: "Sardor Ikromov",
    },
    experience: {
        number: "02.",
        heading: "Ish tajribam",
    },
    jobs: [
        {
            company: "Gennis",
            url: "https://gennis.uz/",
            position: "Frontend dasturchi",
            period: "2024-yil yanvar — hozirgi kungacha",
            points: [
                "O'zbekiston bo'ylab o'nlab o'quv markazlari foydalanadigan multi-tenant ta'lim boshqaruvi SaaS platformasini qurdim va qo'llab-quvvatlayman, bu esa ma'muriy ishlarning ~70% ini avtomatlashtiradi.",
                "React, Redux Toolkit va GSAP yordamida talabalar uchun sinf platformasini arxitektura qildim, silliq va unumli animatsiyalar bilan interaktiv dars oqimlarini yaratdim.",
                "Kodni Feature-Sliced Design (FSD) arxitekturasiga ko'chirishga boshchilik qildim, bu takrorlanuvchi logikani va yangi hamkasblarning loyihaga tez kirishishini yaxshiladi.",
                "Backend muhandislari, dizaynerlar va QA bilan har kuni hamkorlik qilib, haftalik chiqarish sur'atida funksiyalarni to'liq yetkazib berdim.",
            ],
        },
        {
            company: "Turon School",
            url: "https://tisedu.uz/",
            position: "Frontend dasturchi",
            period: "2023-yil may — dekabr",
            points: [
                "Turon Platform — maktabning 60–70% operatsiyalarini, jumladan ro'yxatdan o'tish va onlayn to'lovlarni avtomatlashtiradigan ichki admin/talaba tizimini ishlab chiqdim.",
                "React + Sass asosida dizayn tizimi va qayta ishlatiladigan komponentlar kutubxonasini joriy qildim, bu sahifalarni vizual jihatdan izchil va kengaytirish oson qildi.",
                "Boshlang'ich yuklanish va route darajasidagi code splitting'ni optimallashtirib, asosiy sahifalarda interaktivlikka o'tish vaqtini ~40% ga qisqartirdim.",
            ],
        },
        {
            company: "NTT",
            url: "https://xususiytalim.uz/",
            position: "Frontend dasturchi (Shartnoma)",
            period: "2022-yil avgust — 2023-yil aprel",
            points: [
                "NTT (Nodavlat ta'lim tashkilotlari) uchun ariza beruvchilar va admin platformalarini yetkazib berdim — bu portal orqali abituriyentlar xususiy o'quv muassasalarini topib, hujjat topshiradi.",
                "Butun frontend stekiga javobgar bo'ldim: routing, state boshqaruvi, formalar, validatsiya va REST API bilan integratsiya.",
                "Figma dizaynlarini desktop va mobil qurilmalar uchun piksel-aniq responsive interfeyslarga aylantirdim.",
            ],
        },
        {
            company: "Freelance",
            position: "Frontend dasturchi",
            period: "2021 — 2022",
            points: [
                "HTML, CSS, JavaScript va React yordamida mahalliy bizneslar uchun marketing saytlari va kichik dashboardlar yaratdim.",
                "Ko'pgina loyihalarda yagona dasturchi sifatida ishladim — talablarni yig'ish, prototiplashtirish, qurish va Netlify/Vercel'ga joylashtirish.",
            ],
        },
    ],
    skills: {
        number: "03.",
        heading: "Ko'nikmalarim",
        subtitle: "Men foydalanadigan texnologiya va vositalar",
        categories: [
            { id: "languages", label: "Tillar" },
            { id: "frameworks", label: "Freymvork va kutubxonalar" },
            { id: "tools", label: "Vositalar" },
        ],
    },
    projects: {
        number: "04.",
        heading: "Men yaratgan ba'zi loyihalar",
        subtitle: "Yaqinda yakunlagan loyihalarimdan tanlov",
        featuredLabel: "Tanlangan loyiha",
        detailsAria: "Batafsil",
        githubAria: "GitHub",
        liveAria: "Sayt",
        modalTagsHeading: "Freymvork va tillar",
        backToProjects: "Loyihalarga qaytish",
        projectLabel: "Loyiha",
        overviewHeading: "Loyiha haqida",
        galleryHeading: "Skrinshotlar",
        linksHeading: "Havolalar",
        prevProject: "Oldingi loyiha",
        nextProject: "Keyingi loyiha",
        notFound: "Loyiha topilmadi",
    },
    contact: {
        number: "05.",
        heading: "Bog'lanish",
        subtitle:
            "Hozirda yangi imkoniyatlar izlab yuribman. Savolingiz bo'lsa yoki shunchaki salom demoqchi bo'lsangiz ham, imkon qadar tezroq javob berishga harakat qilaman!",
        emailLabel: "Email",
        telegramLabel: "Telegram foydalanuvchi nomi",
        locationLabel: "Manzil",
        locationValue: "Toshkent, O'zbekiston",
        formHeading: "Menga xabar yuboring",
        formSubtitle: "Quyidagi formani to'ldiring, men imkon qadar tezroq javob beraman.",
        nameLabel: "Ism",
        namePlaceholder: "Ismingiz",
        emailFieldLabel: "Email",
        emailPlaceholder: "email@misol.com",
        usernameLabel: "Telegram foydalanuvchi nomi",
        phoneLabel: "Telefon raqami",
        messageLabel: "Xabar",
        messagePlaceholder: "Xabaringiz...",
        submit: "Yuborish",
        submitting: "Yuborilmoqda...",
        successMessage: "Xabar muvaffaqiyatli yuborildi!",
        errorMessage: "Xatolik yuz berdi. Qaytadan urinib ko'ring.",
        rateLimitedMessage: "Ketma-ket bir nechta xabar yubordingiz. Bir necha daqiqadan keyin qayta urinib ko'ring.",
        usernameErrors: {
            min: "Username kamida 5 ta belgidan iborat bo'lishi kerak",
            max: "Username 32 ta belgidan oshmasligi kerak",
            chars: "Username faqat harflar, raqamlar va _ belgisidan iborat bo'lishi mumkin",
            edge: "Username _ belgisi bilan boshlanishi yoki tugashi mumkin emas",
            double: "Username ketma-ket __ belgilarini o'z ichiga olmaydi",
        },
    },
    footer: {
        credit: "Sardor Ikromov tomonidan ishlab chiqildi",
        stack: "React, TypeScript, Tailwind CSS va GSAP yordamida qurilgan",
        rights: "Barcha huquqlar himoyalangan.",
    },
}

const ru: Dictionary = {
    nav: {
        about: "Обо мне",
        experience: "Опыт",
        skills: "Навыки",
        projects: "Проекты",
        contact: "Контакты",
        resume: "Резюме",
        menuToggle: "Открыть/закрыть меню",
        home: "Главная",
        menuLabel: "Главное меню",
        skipToContent: "Перейти к содержимому",
    },
    loader: {
        tagline: "Готовим интерфейс…",
        status: "Загрузка",
    },
    hero: {
        greeting: "Привет, меня зовут",
        name: "Сардор Икромов.",
        tagline: "Создаю быстрые и удобные веб-приложения.",
        description:
            "Я Frontend-разработчик с опытом более 3 лет: превращаю идеи в быстрые, удобные и масштабируемые веб-приложения на React, Next.js и TypeScript. В {{company}} разрабатываю платформы, которыми каждый день пользуются образовательные центры и государственные организации.",
        company: "Gennis",
        cta: "Посмотреть мои работы",
    },
    about: {
        number: "01.",
        heading: "Обо мне",
        p1: "Привет! Я Сардор, веб-разработчик. Веб-разработкой увлёкся в 2021 году, когда сам собрал свой первый сайт: вёрстка страницы с нуля на HTML и CSS научила меня очень многому.",
        p2: "С тех пор я создаю платформы, которыми каждый день пользуются реальные люди: для {{edu}}, {{classrooms}} и {{gov}} по всему Узбекистану. Сейчас мой фокус — быстрые, удобные и готовые к росту продукты.",
        eduCenters: "образовательных центров",
        classrooms: "онлайн-классов",
        govProjects: "государственных организаций",
        p3: "Технологии, с которыми я работаю в последнее время:",
        name: "Сардор Икромов",
    },
    experience: {
        number: "02.",
        heading: "Опыт работы",
    },
    jobs: [
        {
            company: "Gennis",
            url: "https://gennis.uz/",
            position: "Frontend-разработчик",
            period: "Январь 2024 — по настоящее время",
            points: [
                "Разработал и поддерживаю мультитенантный SaaS-сервис для управления учебными центрами, которым пользуются десятки образовательных центров по всему Узбекистану, автоматизируя ~70% административной работы.",
                "Спроектировал платформу для учеников на React, Redux Toolkit и GSAP, реализовав интерактивные сценарии уроков с плавными и производительными анимациями.",
                "Возглавил миграцию кодовой базы на архитектуру Feature-Sliced Design (FSD), сократив дублирование логики и время адаптации новых разработчиков.",
                "Ежедневно сотрудничал с backend-инженерами, дизайнерами и QA, выпуская функциональность полным циклом с еженедельной периодичностью релизов.",
            ],
        },
        {
            company: "Turon School",
            url: "https://tisedu.uz/",
            position: "Frontend-разработчик",
            period: "Май 2023 — Декабрь 2023",
            points: [
                "Разработал Turon Platform — внутреннюю систему для админов и учеников, автоматизирующую 60–70% операций школы, включая регистрацию и онлайн-оплату.",
                "Внедрил дизайн-систему и библиотеку переиспользуемых компонентов на базе React + Sass, обеспечив визуальную согласованность и лёгкое расширение страниц.",
                "Оптимизировал первоначальную загрузку и code splitting на уровне маршрутов, сократив время до интерактивности на ключевых страницах примерно на 40%.",
            ],
        },
        {
            company: "NTT",
            url: "https://xususiytalim.uz/",
            position: "Frontend-разработчик (контракт)",
            period: "Август 2022 — Апрель 2023",
            points: [
                "Реализовал платформы для абитуриентов и администраторов NTT (Nodavlat ta'lim tashkilotlari) — портала, через который абитуриенты находят и подают документы в частные вузы.",
                "Отвечал за весь frontend-стек: маршрутизацию, управление состоянием, формы, валидацию и интеграцию с REST API.",
                "Переводил дизайны из Figma в точные до пикселя адаптивные интерфейсы для десктопа и мобильных устройств.",
            ],
        },
        {
            company: "Freelance",
            position: "Frontend-разработчик",
            period: "2021 — 2022",
            points: [
                "Создавал маркетинговые сайты и небольшие дашборды для локального бизнеса на HTML, CSS, JavaScript и React.",
                "Работал единственным разработчиком в большинстве проектов — от сбора требований и прототипирования до разработки и деплоя на Netlify / Vercel.",
            ],
        },
    ],
    skills: {
        number: "03.",
        heading: "Мои навыки",
        subtitle: "Технологии и инструменты, с которыми я работаю",
        categories: [
            { id: "languages", label: "Языки" },
            { id: "frameworks", label: "Фреймворки и библиотеки" },
            { id: "tools", label: "Инструменты" },
        ],
    },
    projects: {
        number: "04.",
        heading: "Некоторые мои проекты",
        subtitle: "Подборка проектов, которые я недавно реализовал",
        featuredLabel: "Избранный проект",
        detailsAria: "Подробнее",
        githubAria: "GitHub",
        liveAria: "Сайт",
        modalTagsHeading: "Фреймворки и языки",
        backToProjects: "Назад к проектам",
        projectLabel: "Проект",
        overviewHeading: "О проекте",
        galleryHeading: "Скриншоты",
        linksHeading: "Ссылки",
        prevProject: "Предыдущий проект",
        nextProject: "Следующий проект",
        notFound: "Проект не найден",
    },
    contact: {
        number: "05.",
        heading: "Связаться со мной",
        subtitle:
            "Сейчас я в поиске новых возможностей. Если у вас есть вопрос или вы просто хотите поздороваться — я постараюсь ответить как можно скорее!",
        emailLabel: "Email",
        telegramLabel: "Имя пользователя в Telegram",
        locationLabel: "Локация",
        locationValue: "Ташкент, Узбекистан",
        formHeading: "Отправить мне сообщение",
        formSubtitle: "Заполните форму ниже, и я отвечу вам как можно скорее.",
        nameLabel: "Имя",
        namePlaceholder: "Ваше имя",
        emailFieldLabel: "Email",
        emailPlaceholder: "your.email@example.com",
        usernameLabel: "Имя пользователя в Telegram",
        phoneLabel: "Номер телефона",
        messageLabel: "Сообщение",
        messagePlaceholder: "Ваше сообщение...",
        submit: "Отправить",
        submitting: "Отправка...",
        successMessage: "Сообщение успешно отправлено!",
        errorMessage: "Что-то пошло не так. Попробуйте ещё раз.",
        rateLimitedMessage: "Вы отправили несколько сообщений подряд. Попробуйте снова через несколько минут.",
        usernameErrors: {
            min: "Имя пользователя должно содержать не менее 5 символов",
            max: "Имя пользователя не должно превышать 32 символов",
            chars: "Имя пользователя может содержать только буквы, цифры и подчёркивания",
            edge: "Имя пользователя не может начинаться или заканчиваться подчёркиванием",
            double: "Имя пользователя не может содержать подряд идущие подчёркивания",
        },
    },
    footer: {
        credit: "Разработано Сардором Икромовым",
        stack: "Создано с использованием React, TypeScript, Tailwind CSS и GSAP",
        rights: "Все права защищены.",
    },
}

export const dictionaries: Record<Lang, Dictionary> = { en, uz, ru }

interface LanguageContextValue {
    lang: Lang
    setLang: (lang: Lang) => void
    t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "portfolio-lang"

function detectInitialLang(): Lang {
    if (typeof window === "undefined") return "en"
    const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null
    if (stored && stored in dictionaries) return stored
    const browser = window.navigator.language?.slice(0, 2)
    if (browser === "ru") return "ru"
    if (browser === "uz") return "uz"
    return "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<Lang>(() => detectInitialLang())

    useEffect(() => {
        document.documentElement.lang = lang
        window.localStorage.setItem(STORAGE_KEY, lang)
    }, [lang])

    const setLang = (next: Lang) => setLangState(next)

    const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang])

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider")
    return ctx
}

// Splits a template string containing {{token}} placeholders and substitutes
// each token with the given React node, preserving order and surrounding text.
export function interpolate(template: string, tokens: Record<string, React.ReactNode>): React.ReactNode[] {
    const parts = template.split(/(\{\{\w+\}\})/g)
    return parts.map((part, i) => {
        const match = part.match(/^\{\{(\w+)\}\}$/)
        if (match && tokens[match[1]] !== undefined) {
            return <React.Fragment key={i}>{tokens[match[1]]}</React.Fragment>
        }
        return part ? <React.Fragment key={i}>{part}</React.Fragment> : null
    })
}