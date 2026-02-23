import { useState, useEffect } from "react";
import {
	ChartLineUp,
	ListChecks,
	Gear,
	Bell,
	User,
	MagnifyingGlass,
	Sun,
	Moon,
	Desktop,
	Sparkle,
} from "@phosphor-icons/react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInput,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarRail,
	SidebarSeparator,
	SidebarTrigger,
} from "@honami-ui/ui";
import { Outlet, NavLink } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@honami-ui/ui";
import { Button } from "@honami-ui/ui";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@honami-ui/ui";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbPage,
} from "@honami-ui/ui";

const navItems = [
	{ to: "/", icon: ChartLineUp, label: "Dashboard" },
	{ to: "/tasks", icon: ListChecks, label: "Tasks" },
];

const themes = [
	{ value: "light", label: "Light", icon: Sun },
	{ value: "dark", label: "Dark", icon: Moon },
	{ value: "oled", label: "OLED", icon: Desktop },
] as const;

type Theme = (typeof themes)[number]["value"];

function App() {
	const [theme, setTheme] = useState<Theme>(() => {
		if (typeof window !== "undefined") {
			return (localStorage.getItem("theme") as Theme) || "light";
		}
		return "light";
	});

	useEffect(() => {
		const root = document.documentElement;
		root.removeAttribute("data-theme");
		root.classList.remove("dark");

		if (theme === "dark") {
			root.classList.add("dark");
		} else if (theme !== "light") {
			root.setAttribute("data-theme", theme);
		}

		localStorage.setItem("theme", theme);
	}, [theme]);

	const currentTheme = themes.find((t) => t.value === theme);
	const ThemeIcon = currentTheme?.icon || Sun;

	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader className="border-b border-border">
					<div className="flex items-center gap-2 px-2 py-1">
						<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
							H
						</div>
						<div className="flex flex-col">
							<span className="text-sm font-semibold">Honami UI</span>
							<span className="text-xs text-muted-foreground">Demo App</span>
						</div>
					</div>
				</SidebarHeader>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Navigation</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarInput
								type="search"
								placeholder="Search..."
								className="mb-2"
							/>
							<SidebarMenu>
								{navItems.map((item) => (
									<SidebarMenuItem key={item.to}>
										<SidebarMenuButton asChild>
											<NavLink to={item.to}>
												<item.icon />
												<span>{item.label}</span>
											</NavLink>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
					<SidebarSeparator />
					<SidebarGroup>
						<SidebarGroupLabel>Settings</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton>
										<Gear />
										<span>Settings</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
				<SidebarFooter className="border-t border-border">
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton>
										<Avatar size="sm">
											<AvatarImage src="https://github.com/shadcn.png" />
											<AvatarFallback>JD</AvatarFallback>
										</Avatar>
										<span>John Doe</span>
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end" side="top">
									<DropdownMenuLabel>My Account</DropdownMenuLabel>
									<DropdownMenuSeparator />
									<DropdownMenuItem>Profile</DropdownMenuItem>
									<DropdownMenuItem>Settings</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem>Sign out</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarFooter>
				<SidebarRail />
			</Sidebar>
			<SidebarInset>
				<header className="flex h-14 items-center gap-4 border-b border-border px-4">
					<SidebarTrigger />
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbPage>Honami UI Demo</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
					<div className="flex-1" />
					<div className="flex items-center gap-2">
						<Button variant="ghost" size="icon-sm">
							<MagnifyingGlass />
						</Button>
						<Button variant="ghost" size="icon-sm">
							<Bell />
						</Button>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="ghost" size="icon-sm">
									<ThemeIcon />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuLabel>Theme</DropdownMenuLabel>
								<DropdownMenuSeparator />
								{themes.map((t) => (
									<DropdownMenuItem
										key={t.value}
										onClick={() => setTheme(t.value)}
										className="gap-2"
									>
										<t.icon />
										<span>{t.label}</span>
										{theme === t.value && (
											<span className="ml-auto text-xs text-muted-foreground">
												✓
											</span>
										)}
									</DropdownMenuItem>
								))}
							</DropdownMenuContent>
						</DropdownMenu>
						<Button variant="ghost" size="icon-sm">
							<User />
						</Button>
					</div>
				</header>
				<main className="flex-1 overflow-auto p-6">
					<Outlet />
				</main>
			</SidebarInset>
		</SidebarProvider>
	);
}

export default App;
