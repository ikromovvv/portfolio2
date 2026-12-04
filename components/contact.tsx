"use client"

import type React from "react"

import {useRef, useState} from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin } from "lucide-react"
import { sendMessageToTelegram } from "@/actions/send-message"
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import { useLanguage } from "@/lib/i18n";
gsap.registerPlugin(ScrollTrigger);
function TelegramIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M21.198 3.698l-9.5 9.5-4.5-4.5" />
            <path d="M21.198 3.698l-6.5 17.5-4.5-8-8-4.5z" />
        </svg>
    )
}
export function Contact() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        username: "",
        message: "",
    })
    const [isLoading, setIsLoading] = useState(false)
    const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)
    const [usernameError, setUsernameError] = useState<string | null>(null)
    // Spam signals sent with the form: a honeypot field and when the page was opened.
    const honeypotRef = useRef<HTMLInputElement | null>(null)
    const formStartedAt = useRef(Date.now())

    const containerRef = useRef(null)

    const titleRef = useRef(null)
    const subTitleRef = useRef(null)
    const emailRef = useRef(null)
    const telegramRef = useRef(null)
    const locationRef = useRef(null)


    useGSAP(() => {
        gsap.from(titleRef.current, {
            scrollTrigger: {
                trigger: titleRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
            y: -40,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
        })
        gsap.from(subTitleRef.current, {
            scrollTrigger: {
                trigger: subTitleRef.current,
                start: "top 90%",
                toggleActions: "play none none reverse",
            },
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
        })
        gsap.from([emailRef.current, telegramRef.current, locationRef.current], {
            scrollTrigger: {
                trigger: emailRef.current,
                start: "top 90%",
                toggleActions: "play none none reverse",
            },
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
        })

    } , {scope: containerRef, dependencies: [t]})

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.trim()
        if (value.length > 0 && !value.startsWith("+")) {
            value = "+" + value
        }

        setFormData({ ...formData, phone: value })

    }

    const validateUsername = (username: string): string | null => {
        const cleanUsername = username.replace("@", "")

        if (cleanUsername.length === 0) {
            return null
        }

        if (cleanUsername.length < 5) {
            return t.contact.usernameErrors.min
        }
        if (cleanUsername.length > 32) {
            return t.contact.usernameErrors.max
        }

        const validCharsRegex = /^[a-zA-Z0-9_]+$/
        if (!validCharsRegex.test(cleanUsername)) {
            return t.contact.usernameErrors.chars
        }

        if (cleanUsername.startsWith("_") || cleanUsername.endsWith("_")) {
            return t.contact.usernameErrors.edge
        }

        if (cleanUsername.includes("__")) {
            return t.contact.usernameErrors.double
        }

        return null
    }

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.trim()

        value = value.replace(/[^a-zA-Z0-9_@]/g, "")

        if (value.length > 0 && !value.startsWith("@")) {
            value = "@" + value
        }

        setFormData({ ...formData, username: value })

        const error = validateUsername(value)
        setUsernameError(error)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const usernameValidationError = validateUsername(formData.username)
        if (usernameValidationError) {
            setUsernameError(usernameValidationError)
            return
        }

        setIsLoading(true)
        setStatus(null)

        const formDataObj = new FormData()
        formDataObj.append("name", formData.name)
        formDataObj.append("email", formData.email)
        formDataObj.append("phone", formData.phone)
        formDataObj.append("username", formData.username)
        formDataObj.append("message", formData.message)
        formDataObj.append("website", honeypotRef.current?.value ?? "")
        formDataObj.append("startedAt", String(formStartedAt.current))

        const result = await sendMessageToTelegram(formDataObj)

        setIsLoading(false)

        if (result.success) {
            setStatus({ type: "success", message: t.contact.successMessage })
            setFormData({ name: "", email: "", phone: "", username: "", message: "" })
        } else {
            const message = result.error === "rate_limited" ? t.contact.rateLimitedMessage : t.contact.errorMessage
            setStatus({ type: "error", message })
        }
    }

    return (
        <section id="contact" className="flex items-center justify-center px-4 sm:px-6 py-20 overflow-hidden">
            <div ref={containerRef} className="container mx-auto max-w-4xl">
                <div className="space-y-12">
                    <div className="space-y-4 text-center">
                        <p ref={titleRef} className="font-mono text-sm text-primary tracking-widest uppercase">
                            {t.contact.number}
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                            {t.contact.heading}
                        </h2>
                        <p ref={subTitleRef} className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                            {t.contact.subtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                        <Card
                            ref={emailRef}
                            className="cursor-pointer hover:bg-accent/50 transition-colors"
                        >
                            <a href="mailto:isardor859@gmail.com">
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Mail className="h-5 w-5 text-primary" />
                                        </div>
                                        <CardTitle className="text-base sm:text-lg">{t.contact.emailLabel}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-sm break-all">isardor859@gmail.com</CardDescription>
                                </CardContent>
                            </a>
                        </Card>

                        <Card
                            ref={telegramRef}
                            className="cursor-pointer hover:bg-accent/50 transition-colors"
                        >
                            <a href="https://t.me/ikromovvvl" target={"_blank"}>
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <TelegramIcon className="h-5 w-5 text-primary" />
                                        </div>
                                        <CardTitle className="text-base sm:text-lg">{t.contact.telegramLabel}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-sm font-mono">@ikromovvvl</CardDescription>
                                </CardContent>
                            </a>
                        </Card>

                        <Card
                            ref={locationRef}
                            className="sm:col-span-2 md:col-span-1"
                        >
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <CardTitle className="text-base sm:text-lg">{t.contact.locationLabel}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-sm">{t.contact.locationValue}</CardDescription>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg sm:text-xl">{t.contact.formHeading}</CardTitle>
                            <CardDescription className="text-sm sm:text-base">
                                {t.contact.formSubtitle}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
                                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                                    <label htmlFor="website">Website</label>
                                    <input ref={honeypotRef} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium">
                                        {t.contact.nameLabel}
                                    </label>
                                    <Input
                                        id="name"
                                        placeholder={t.contact.namePlaceholder}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">
                                        {t.contact.emailFieldLabel}
                                    </label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder={t.contact.emailPlaceholder}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="username" className="text-sm font-medium">
                                            {t.contact.usernameLabel}
                                        </label>
                                        <Input
                                            id="username"
                                            type="text"
                                            placeholder="@username"
                                            value={formData.username}
                                            onChange={handleUsernameChange}
                                            required
                                            disabled={isLoading}
                                            className={`font-mono ${usernameError ? "border-red-500" : ""}`}
                                        />
                                        {usernameError && (
                                            <p className="text-xs text-red-500">{usernameError}</p>
                                        ) }
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium">
                                            {t.contact.phoneLabel}
                                        </label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            placeholder="+998 90 123 45 67"
                                            value={formData.phone}
                                            onChange={handlePhoneChange}
                                            required
                                            disabled={isLoading}
                                            className="font-mono"
                                            maxLength={15}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium">
                                        {t.contact.messageLabel}
                                    </label>
                                    <Textarea
                                        id="message"
                                        placeholder={t.contact.messagePlaceholder}
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                                {status && (
                                    <div
                                        className={`p-3 rounded-lg text-sm ${
                                            status.type === "success"
                                                ? "bg-green-500/10 text-green-500 border border-green-500/20"
                                                : "bg-red-500/10 text-red-500 border border-red-500/20"
                                        }`}
                                    >
                                        {status.message}
                                    </div>
                                )}
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isLoading || !!usernameError}
                                >
                                    {isLoading ? t.contact.submitting : t.contact.submit}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}