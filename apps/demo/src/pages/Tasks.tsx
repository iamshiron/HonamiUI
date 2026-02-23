import { useState } from "react";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	Table,
	TableHeader,
	TableBody,
	TableHead,
	TableRow,
	TableCell,
	Badge,
	Button,
	Checkbox,
	Input,
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
	PaginationEllipsis,
	Avatar,
	AvatarFallback,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Label,
	Textarea,
} from "@honami-ui/ui";
import {
	DotsThree,
	Funnel,
	MagnifyingGlass,
	Plus,
	Trash,
	PencilSimple,
	Eye,
	DownloadSimple,
	ArrowUp,
	ArrowDown,
	CaretUpDown,
} from "@phosphor-icons/react";

type Task = {
	id: number;
	title: string;
	description: string;
	status: "To Do" | "In Progress" | "Review" | "Completed";
	priority: "Low" | "Medium" | "High" | "Critical";
	assignee: { name: string; avatar: string };
	dueDate: string;
	project: string;
	created: string;
};

const tasks: Task[] = [
	{
		id: 1,
		title: "Implement user authentication",
		description: "Add OAuth2 and JWT authentication",
		status: "In Progress",
		priority: "High",
		assignee: { name: "John Doe", avatar: "JD" },
		dueDate: "2024-02-15",
		project: "Backend API",
		created: "2024-01-20",
	},
	{
		id: 2,
		title: "Design dashboard layout",
		description: "Create wireframes and mockups",
		status: "Review",
		priority: "Medium",
		assignee: { name: "Jane Smith", avatar: "JS" },
		dueDate: "2024-02-10",
		project: "UI Design",
		created: "2024-01-18",
	},
	{
		id: 3,
		title: "Write API documentation",
		description: "Document all REST endpoints",
		status: "To Do",
		priority: "Low",
		assignee: { name: "Bob Wilson", avatar: "BW" },
		dueDate: "2024-02-20",
		project: "Documentation",
		created: "2024-01-22",
	},
	{
		id: 4,
		title: "Fix navigation bug",
		description: "Mobile menu not closing properly",
		status: "Completed",
		priority: "Critical",
		assignee: { name: "Alice Brown", avatar: "AB" },
		dueDate: "2024-02-05",
		project: "Frontend",
		created: "2024-01-15",
	},
	{
		id: 5,
		title: "Set up CI/CD pipeline",
		description: "Configure GitHub Actions",
		status: "In Progress",
		priority: "High",
		assignee: { name: "Charlie Davis", avatar: "CD" },
		dueDate: "2024-02-12",
		project: "DevOps",
		created: "2024-01-19",
	},
	{
		id: 6,
		title: "Optimize database queries",
		description: "Improve query performance",
		status: "To Do",
		priority: "Medium",
		assignee: { name: "Diana Evans", avatar: "DE" },
		dueDate: "2024-02-18",
		project: "Backend API",
		created: "2024-01-21",
	},
	{
		id: 7,
		title: "Add unit tests",
		description: "Increase test coverage to 80%",
		status: "Review",
		priority: "Medium",
		assignee: { name: "Eve Foster", avatar: "EF" },
		dueDate: "2024-02-14",
		project: "Testing",
		created: "2024-01-17",
	},
	{
		id: 8,
		title: "Update dependencies",
		description: "Upgrade all npm packages",
		status: "Completed",
		priority: "Low",
		assignee: { name: "Frank Green", avatar: "FG" },
		dueDate: "2024-02-08",
		project: "Maintenance",
		created: "2024-01-16",
	},
	{
		id: 9,
		title: "Create user onboarding flow",
		description: "Design and implement onboarding",
		status: "In Progress",
		priority: "High",
		assignee: { name: "Grace Hill", avatar: "GH" },
		dueDate: "2024-02-16",
		project: "UX",
		created: "2024-01-23",
	},
	{
		id: 10,
		title: "Implement dark mode",
		description: "Add theme toggle support",
		status: "To Do",
		priority: "Low",
		assignee: { name: "Henry Irving", avatar: "HI" },
		dueDate: "2024-02-22",
		project: "Frontend",
		created: "2024-01-24",
	},
	{
		id: 11,
		title: "Security audit",
		description: "Perform security review",
		status: "Review",
		priority: "Critical",
		assignee: { name: "Ivy Jones", avatar: "IJ" },
		dueDate: "2024-02-11",
		project: "Security",
		created: "2024-01-20",
	},
	{
		id: 12,
		title: "Mobile responsive fixes",
		description: "Fix layout issues on mobile",
		status: "Completed",
		priority: "Medium",
		assignee: { name: "Jack King", avatar: "JK" },
		dueDate: "2024-02-09",
		project: "Frontend",
		created: "2024-01-18",
	},
];

const statusColors: Record<
	Task["status"],
	"default" | "secondary" | "outline" | "destructive"
> = {
	"To Do": "outline",
	"In Progress": "secondary",
	Review: "default",
	Completed: "default",
};

const priorityColors: Record<
	Task["priority"],
	"default" | "secondary" | "outline" | "destructive"
> = {
	Low: "outline",
	Medium: "secondary",
	High: "default",
	Critical: "destructive",
};

function Tasks() {
	const [selectedTasks, setSelectedTasks] = useState<number[]>([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState<string>("all");
	const [sortField, setSortField] = useState<keyof Task>("dueDate");
	const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 8;

	const filteredTasks = tasks
		.filter((task) => {
			const matchesSearch =
				task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				task.assignee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				task.project.toLowerCase().includes(searchQuery.toLowerCase());
			const matchesStatus =
				statusFilter === "all" || task.status === statusFilter;
			return matchesSearch && matchesStatus;
		})
		.sort((a, b) => {
			const aValue = a[sortField];
			const bValue = b[sortField];
			if (typeof aValue === "string" && typeof bValue === "string") {
				return sortDirection === "asc"
					? aValue.localeCompare(bValue)
					: bValue.localeCompare(aValue);
			}
			return 0;
		});

	const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
	const paginatedTasks = filteredTasks.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	);

	const toggleSelectAll = () => {
		if (selectedTasks.length === paginatedTasks.length) {
			setSelectedTasks([]);
		} else {
			setSelectedTasks(paginatedTasks.map((t) => t.id));
		}
	};

	const toggleSelectTask = (id: number) => {
		setSelectedTasks((prev) =>
			prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
		);
	};

	const handleSort = (field: keyof Task) => {
		if (sortField === field) {
			setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
		} else {
			setSortField(field);
			setSortDirection("asc");
		}
	};

	const SortIcon = ({ field }: { field: keyof Task }) => {
		if (sortField !== field)
			return <CaretUpDown className="size-3 opacity-50" />;
		return sortDirection === "asc" ? (
			<ArrowUp className="size-3" />
		) : (
			<ArrowDown className="size-3" />
		);
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-semibold">Tasks</h1>
					<p className="text-muted-foreground">
						Manage and track your project tasks
					</p>
				</div>
				<div className="flex gap-2">
					<Dialog>
						<DialogTrigger asChild>
							<Button variant="outline">
								<DownloadSimple />
								Export
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Export Tasks</DialogTitle>
								<DialogDescription>
									Choose the format for exporting your tasks.
								</DialogDescription>
							</DialogHeader>
							<div className="grid gap-4 py-4">
								<Button variant="outline" className="w-full justify-start">
									Export as CSV
								</Button>
								<Button variant="outline" className="w-full justify-start">
									Export as JSON
								</Button>
								<Button variant="outline" className="w-full justify-start">
									Export as PDF
								</Button>
							</div>
						</DialogContent>
					</Dialog>
					<Dialog>
						<DialogTrigger asChild>
							<Button>
								<Plus />
								New Task
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Create New Task</DialogTitle>
								<DialogDescription>
									Add a new task to your project.
								</DialogDescription>
							</DialogHeader>
							<div className="grid gap-4 py-4">
								<div className="grid gap-2">
									<Label htmlFor="title">Title</Label>
									<Input id="title" placeholder="Task title" />
								</div>
								<div className="grid gap-2">
									<Label htmlFor="description">Description</Label>
									<Textarea id="description" placeholder="Task description" />
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div className="grid gap-2">
										<Label>Priority</Label>
										<Select defaultValue="medium">
											<SelectTrigger>
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="low">Low</SelectItem>
												<SelectItem value="medium">Medium</SelectItem>
												<SelectItem value="high">High</SelectItem>
												<SelectItem value="critical">Critical</SelectItem>
											</SelectContent>
										</Select>
									</div>
									<div className="grid gap-2">
										<Label>Status</Label>
										<Select defaultValue="todo">
											<SelectTrigger>
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="todo">To Do</SelectItem>
												<SelectItem value="progress">In Progress</SelectItem>
												<SelectItem value="review">Review</SelectItem>
												<SelectItem value="completed">Completed</SelectItem>
											</SelectContent>
										</Select>
									</div>
								</div>
							</div>
							<DialogFooter>
								<Button>Create Task</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>
			</div>

			<Card>
				<CardHeader>
					<div className="flex items-center justify-between">
						<div>
							<CardTitle>All Tasks</CardTitle>
							<CardDescription>
								{filteredTasks.length} task
								{filteredTasks.length !== 1 ? "s" : ""} found
							</CardDescription>
						</div>
						{selectedTasks.length > 0 && (
							<AlertDialog>
								<AlertDialogTrigger asChild>
									<Button variant="destructive" size="sm">
										<Trash />
										Delete ({selectedTasks.length})
									</Button>
								</AlertDialogTrigger>
								<AlertDialogContent>
									<AlertDialogHeader>
										<AlertDialogTitle>Delete Tasks</AlertDialogTitle>
										<AlertDialogDescription>
											Are you sure you want to delete {selectedTasks.length}{" "}
											task
											{selectedTasks.length !== 1 ? "s" : ""}? This action
											cannot be undone.
										</AlertDialogDescription>
									</AlertDialogHeader>
									<AlertDialogFooter>
										<AlertDialogCancel>Cancel</AlertDialogCancel>
										<AlertDialogAction
											onClick={() => setSelectedTasks([])}
											className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
										>
											Delete
										</AlertDialogAction>
									</AlertDialogFooter>
								</AlertDialogContent>
							</AlertDialog>
						)}
					</div>
				</CardHeader>
				<CardContent>
					<div className="flex items-center gap-4 mb-4">
						<div className="relative flex-1 max-w-sm">
							<MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
							<Input
								placeholder="Search tasks..."
								className="pl-9"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
							/>
						</div>
						<Select value={statusFilter} onValueChange={setStatusFilter}>
							<SelectTrigger className="w-[180px]">
								<Funnel className="size-4" />
								<SelectValue placeholder="Filter by status" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Statuses</SelectItem>
								<SelectItem value="To Do">To Do</SelectItem>
								<SelectItem value="In Progress">In Progress</SelectItem>
								<SelectItem value="Review">Review</SelectItem>
								<SelectItem value="Completed">Completed</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div className="rounded-lg border">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-12">
										<Checkbox
											checked={
												selectedTasks.length === paginatedTasks.length &&
												paginatedTasks.length > 0
											}
											onCheckedChange={toggleSelectAll}
										/>
									</TableHead>
									<TableHead>
										<button
											type="button"
											onClick={() => handleSort("title")}
											className="flex items-center gap-1 hover:text-foreground"
										>
											Task
											<SortIcon field="title" />
										</button>
									</TableHead>
									<TableHead>
										<button
											type="button"
											onClick={() => handleSort("status")}
											className="flex items-center gap-1 hover:text-foreground"
										>
											Status
											<SortIcon field="status" />
										</button>
									</TableHead>
									<TableHead>
										<button
											type="button"
											onClick={() => handleSort("priority")}
											className="flex items-center gap-1 hover:text-foreground"
										>
											Priority
											<SortIcon field="priority" />
										</button>
									</TableHead>
									<TableHead>Assignee</TableHead>
									<TableHead>
										<button
											type="button"
											onClick={() => handleSort("dueDate")}
											className="flex items-center gap-1 hover:text-foreground"
										>
											Due Date
											<SortIcon field="dueDate" />
										</button>
									</TableHead>
									<TableHead>
										<button
											type="button"
											onClick={() => handleSort("project")}
											className="flex items-center gap-1 hover:text-foreground"
										>
											Project
											<SortIcon field="project" />
										</button>
									</TableHead>
									<TableHead className="w-12" />
								</TableRow>
							</TableHeader>
							<TableBody>
								{paginatedTasks.length === 0 ? (
									<TableRow>
										<TableCell colSpan={8} className="h-24 text-center">
											No tasks found.
										</TableCell>
									</TableRow>
								) : (
									paginatedTasks.map((task) => (
										<TableRow
											key={task.id}
											data-state={
												selectedTasks.includes(task.id) ? "selected" : undefined
											}
										>
											<TableCell>
												<Checkbox
													checked={selectedTasks.includes(task.id)}
													onCheckedChange={() => toggleSelectTask(task.id)}
												/>
											</TableCell>
											<TableCell>
												<div>
													<div className="font-medium">{task.title}</div>
													<div className="text-xs text-muted-foreground line-clamp-1">
														{task.description}
													</div>
												</div>
											</TableCell>
											<TableCell>
												<Badge variant={statusColors[task.status]}>
													{task.status}
												</Badge>
											</TableCell>
											<TableCell>
												<Badge variant={priorityColors[task.priority]}>
													{task.priority}
												</Badge>
											</TableCell>
											<TableCell>
												<div className="flex items-center gap-2">
													<Avatar size="sm">
														<AvatarFallback>
															{task.assignee.avatar}
														</AvatarFallback>
													</Avatar>
													<span className="text-sm">{task.assignee.name}</span>
												</div>
											</TableCell>
											<TableCell>{task.dueDate}</TableCell>
											<TableCell>
												<Badge variant="outline">{task.project}</Badge>
											</TableCell>
											<TableCell>
												<DropdownMenu>
													<DropdownMenuTrigger asChild>
														<Button variant="ghost" size="icon-sm">
															<DotsThree />
														</Button>
													</DropdownMenuTrigger>
													<DropdownMenuContent align="end">
														<DropdownMenuLabel>Actions</DropdownMenuLabel>
														<DropdownMenuSeparator />
														<DropdownMenuItem>
															<Eye />
															View Details
														</DropdownMenuItem>
														<DropdownMenuItem>
															<PencilSimple />
															Edit
														</DropdownMenuItem>
														<DropdownMenuSeparator />
														<DropdownMenuItem className="text-destructive">
															<Trash />
															Delete
														</DropdownMenuItem>
													</DropdownMenuContent>
												</DropdownMenu>
											</TableCell>
										</TableRow>
									))
								)}
							</TableBody>
						</Table>
					</div>

					{totalPages > 1 && (
						<div className="mt-4 flex items-center justify-between">
							<div className="text-sm text-muted-foreground">
								Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
								{Math.min(currentPage * itemsPerPage, filteredTasks.length)} of{" "}
								{filteredTasks.length} results
							</div>
							<Pagination>
								<PaginationContent>
									<PaginationItem>
										<PaginationPrevious
											onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
											className={
												currentPage === 1
													? "pointer-events-none opacity-50"
													: "cursor-pointer"
											}
										/>
									</PaginationItem>
									{Array.from({ length: totalPages }, (_, i) => i + 1).map(
										(page) => (
											<PaginationItem key={page}>
												{page === 1 ||
												page === totalPages ||
												Math.abs(page - currentPage) <= 1 ? (
													<PaginationLink
														onClick={() => setCurrentPage(page)}
														isActive={currentPage === page}
														className="cursor-pointer"
													>
														{page}
													</PaginationLink>
												) : page === currentPage - 2 ||
													page === currentPage + 2 ? (
													<PaginationEllipsis />
												) : null}
											</PaginationItem>
										),
									)}
									<PaginationItem>
										<PaginationNext
											onClick={() =>
												setCurrentPage((p) => Math.min(totalPages, p + 1))
											}
											className={
												currentPage === totalPages
													? "pointer-events-none opacity-50"
													: "cursor-pointer"
											}
										/>
									</PaginationItem>
								</PaginationContent>
							</Pagination>
						</div>
					)}
				</CardContent>
			</Card>

			<div className="grid gap-4 md:grid-cols-3">
				<Card>
					<CardHeader>
						<CardTitle>Task Statistics</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Total Tasks</span>
							<span className="font-semibold">{tasks.length}</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Completed</span>
							<span className="font-semibold text-green-500">
								{tasks.filter((t) => t.status === "Completed").length}
							</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">In Progress</span>
							<span className="font-semibold text-blue-500">
								{tasks.filter((t) => t.status === "In Progress").length}
							</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Pending</span>
							<span className="font-semibold text-yellow-500">
								{tasks.filter((t) => t.status === "To Do").length}
							</span>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Priority Distribution</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span>Critical</span>
								<span>
									{tasks.filter((t) => t.priority === "Critical").length}
								</span>
							</div>
							<div className="h-2 bg-muted rounded-full overflow-hidden">
								<div
									className="h-full bg-destructive"
									style={{
										width: `${(tasks.filter((t) => t.priority === "Critical").length / tasks.length) * 100}%`,
									}}
								/>
							</div>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span>High</span>
								<span>{tasks.filter((t) => t.priority === "High").length}</span>
							</div>
							<div className="h-2 bg-muted rounded-full overflow-hidden">
								<div
									className="h-full bg-primary"
									style={{
										width: `${(tasks.filter((t) => t.priority === "High").length / tasks.length) * 100}%`,
									}}
								/>
							</div>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span>Medium</span>
								<span>
									{tasks.filter((t) => t.priority === "Medium").length}
								</span>
							</div>
							<div className="h-2 bg-muted rounded-full overflow-hidden">
								<div
									className="h-full bg-secondary"
									style={{
										width: `${(tasks.filter((t) => t.priority === "Medium").length / tasks.length) * 100}%`,
									}}
								/>
							</div>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span>Low</span>
								<span>{tasks.filter((t) => t.priority === "Low").length}</span>
							</div>
							<div className="h-2 bg-muted rounded-full overflow-hidden">
								<div
									className="h-full bg-muted-foreground/30"
									style={{
										width: `${(tasks.filter((t) => t.priority === "Low").length / tasks.length) * 100}%`,
									}}
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Recent Activity</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<div className="flex items-start gap-3">
								<div className="size-2 mt-2 rounded-full bg-green-500" />
								<div>
									<p className="text-sm">Task completed</p>
									<p className="text-xs text-muted-foreground">
										Mobile responsive fixes
									</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<div className="size-2 mt-2 rounded-full bg-blue-500" />
								<div>
									<p className="text-sm">Task updated</p>
									<p className="text-xs text-muted-foreground">
										Set up CI/CD pipeline
									</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<div className="size-2 mt-2 rounded-full bg-primary" />
								<div>
									<p className="text-sm">New task created</p>
									<p className="text-xs text-muted-foreground">
										Implement dark mode
									</p>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

export default Tasks;
