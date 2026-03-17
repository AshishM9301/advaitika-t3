"use client"

import * as React from "react"
import Link from "next/link"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Image from "next/image"
import { cx } from "class-variance-authority"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const menuItems: { title: string; href: string; items?: { title: string; href: string; }[]; button?: boolean }[] = [
    {
        title: "Home",
        href: "/",
    },
    {
        title: "About",
        href: "/about",
    },
    {
        title: "Solutions",
        href: "/solutions",
        items: [
            {
                title: "Mining & Mineral Material Handling",
                href: "/solutions/mining-mineral-handling",
            },
            {
                title: "Oil & Gas",
                href: "/solutions/oil-gas",
            },
            {
                title: "Steels & Metals",
                href: "/solutions/steels-metals",
            },
            {
                title: "Power Utilities",
                href: "/solutions/power-utilities",
            },
            {
                title: "Infrastructure",
                href: "/solutions/infrastructure",
            },
            {
                title: "Water & Wastewater",
                href: "/solutions/water-wastewater",
            },
            {
                title: "Industrial Automation",
                href: "/solutions/industrial-automation",
            },
            {
                title: "Underground Mines Networks",
                href: "/solutions/underground-mines-networks",
            },
        ],
    },
    {
        title: "Products",
        href: "/products",
    },
    {
        title: "Projects",
        href: "/projects",
    },
    {
        title: "Clients",
        href: "/clients",
    },
    {
        title: "News",
        href: "/news",
    },
    {
        title: "Contact Us",
        href: "/contact",
        button: true,
    },
]

export function NavBar() {
    const pathname = usePathname()

    return (
        <div className="w-full border-b text-gray-600 font-sans">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <NavigationMenu className="max-w-none">
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuLink className='hover:bg-transparent' render={<Link href="/">
                                <Image src="/logo.png" alt="Logo" width={100} height={100} />
                            </Link>} />
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>

                <NavigationMenu className="max-w-none">
                    <NavigationMenuList className="gap-4">
                        {menuItems.map((item) => (
                            <NavigationMenuItem key={item.href}>
                                {item.items ? (
                                    <>
                                        <NavigationMenuTrigger >{item.title}</NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <ul className="flex flex-col w-[200px] gap-3 p-4 ">
                                                {item.items?.map((subItem) => (
                                                    <ListItem key={subItem.href} title={subItem.title} href={subItem.href} />
                                                ))}
                                            </ul>
                                        </NavigationMenuContent>
                                    </>
                                ) : item.button ? (
                                    <NavigationMenuLink render={<Button variant="outline" size="lg" className={cx("px-8 py-4 w-32 text-sm font-medium transition-colors hover:bg-blue-700! hover:text-blue-50 text-blue-50 bg-blue-600 focus:bg-blue-600 focus:text-blue-50")}>
                                        {item.title}
                                    </Button>} />
                                ) : (
                                    <NavigationMenuLink render={<Link href={item.href} className={cx("px-4 py-2 text-sm font-medium transition-colors hover:text-blue-600 hover:bg-blue-50!", pathname === item.href ? "text-blue-600 bg-blue-50 focus:bg-blue-50 focus:text-blue-600" : "")}>
                                        {item.title}
                                    </Link>} />
                                )}
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </div>
    )
}

function ListItem({
    title,
    href,
    className,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li className={className} {...props}>
            <NavigationMenuLink render={<Link href={href} className="block select-none rounded-md px-3  leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                <div className="text-xs font-medium leading-none">{title}</div>

            </Link>} />
        </li>
    )
}
