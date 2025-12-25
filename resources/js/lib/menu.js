import {
    LayoutDashboard,
    FileText,
    Files,
    ListTree,
    ShieldCheck,
    LayoutTemplate,
    Users,
} from "lucide-react";
const menu = [
    {
        group: "main",
        items: [
            {
                label: "Dashboard",
                href: "/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },
    {
        group: "Dokumen",
        items: [
            {
                label: "Suket",
                href: "/suket",
                icon: FileText,
            },
            {
                label: "Template",
                href: "/template",
                icon: LayoutTemplate,
            },
            {
                label: "Menu Pilihan",
                href: "/menu-pilihan",
                icon: ListTree,
            },
            {
                label: "Otoritas",
                href: "/otoritas",
                icon: ShieldCheck,
            },
            {
                label: "Footer",
                href: "/footer",
                icon: Files,
            },
        ],
    },
    {
        group: "Pengaturan",
        items: [
            {
                label: "User",
                href: "/user",
                icon: Users,
            },
        ],
    },
];

export default menu;