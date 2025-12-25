import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import ApplicationLogo from "@/Components/ApplicationLogo";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import PrimaryButton from "@/Components/PrimaryButton";
import { usePage } from "@inertiajs/react";
import menu from "@/lib/menu";
import { LogOutIcon } from "lucide-react";

export default function AuthenticatedLayout({ user, children, header }) {
    const { url } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">

            <div className="hidden md:flex w-64 flex-col bg-blue-100 border-r">
                <div className="h-16 flex items-center border-b border-gray-400 text-xl font-semibold gap-2 ps-8">
                    <ApplicationLogo className="w-8 h-8" />
                    Web Suket
                </div>

                <nav className="flex-1 p-4 space-y-2 bg-blue-100">

                    {menu.map((group) => (
                        <div key={group.group} className="mb-4">
                            {group.group !== "main" && (
                                <p className="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase">
                                    {group.group}
                                </p>
                            )}

                            {group.items.map((m) => {
                                const isActive = url.startsWith(m.href);
                                const Icon = m.icon;

                                return (
                                    <Link
                                        key={m.href}
                                        href={m.href}
                                        className={`flex items-center gap-3 px-4 py-2 rounded transition ${isActive
                                            ? "bg-blue-300 font-bold shadow"
                                            : "hover:bg-gray-100"
                                            }`}
                                    >
                                        <Icon size={18} />
                                        <span>{m.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>
            </div>

            <div
                className={`fixed inset-0 bg-black/30 z-40 md:hidden transition ${sidebarOpen ? "block" : "hidden"
                    }`}
                onClick={() => setSidebarOpen(false)}
            ></div>

            <div
                className={`fixed z-50 top-0 left-0 bg-blue-100 w-64 h-full border-r p-4 transition-transform md:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center text-xl font-semibold gap-2 mb-6">
                    <ApplicationLogo className="w-8 h-8" />
                    <div className="font-semibold text-lg">Web Suket</div>
                </div>

                {menu.map((group) => (
                    <div key={group.group} className="mb-4">
                        <p className="px-4 py-1 text-xs font-semibold text-gray-500 uppercase">
                            {group.group}
                        </p>

                        {group.items.map((m) => {
                            const Icon = m.icon;

                            return (
                                <Link
                                    key={m.href}
                                    href={m.href}
                                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 border-b border-gray-200"
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <Icon size={18} />
                                    <span>{m.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </div>

            {/* ========== MAIN AREA ========== */}
            <div className="flex-1 flex flex-col">

                {/* ========== TOPBAR ========== */}
                <header className="bg-white h-16 border-b flex items-center justify-between px-4 md:px-6">

                    <div className="flex gap-2 items-center">
                        {/* Button for mobile sidebar */}
                        <Button
                            className="md:hidden p-2"
                            onClick={() => setSidebarOpen(true)}
                            variant="ghost"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </Button>

                        {/* Header Title (if any) */}
                        <div className="font-medium text-lg pe-16"><h2 className="font-semibold text-md md:text-lg text-gray-900 leading-tight">{header}</h2></div>
                    </div>

                    {/* Profile dropdown – SAME for desktop & mobile */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="flex items-center gap-2">
                                <span className="w-20 md:w-full truncate">{user.name}</span>
                                <svg className="w-4 h-4" fill="currentColor">
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                                    />
                                </svg>
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" className="w-40 my-1">
                            <DropdownMenuItem className="justify-end cursor-pointer"
                                onClick={() => router.post(route("logout"))}
                            >
                                <div className="font-bold text-red-500 flex justify-end gap-2 items-center my-2">
                                    Keluar
                                    <LogOutIcon className="w-4 h-4" />
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </header>

                <main className="p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
