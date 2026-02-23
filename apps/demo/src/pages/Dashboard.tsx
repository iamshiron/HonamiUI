import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
	CardAction,
	Badge,
	Button,
	Progress,
	Avatar,
	AvatarImage,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount,
	Table,
	TableHeader,
	TableBody,
	TableHead,
	TableRow,
	TableCell,
	Tabs,
	TabsList,
	TabsTrigger,
	TabsContent,
	Alert,
	Switch,
	Checkbox,
	Slider,
	Spinner,
	Skeleton,
} from "@honami-ui/ui";
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	BarChart,
	Bar,
	PieChart,
	Pie,
	Cell,
	LineChart,
	Line,
} from "recharts";
import {
	ArrowUp,
	ArrowDown,
	DotsThree,
	DownloadSimple,
	Plus,
	Users,
	ShoppingCart,
	CurrencyDollar,
	TrendUp,
	Warning,
	CheckCircle,
} from "@phosphor-icons/react";

const areaData = [
	{ month: "Jan", revenue: 4000, profit: 2400 },
	{ month: "Feb", revenue: 3000, profit: 1398 },
	{ month: "Mar", revenue: 2000, profit: 9800 },
	{ month: "Apr", revenue: 2780, profit: 3908 },
	{ month: "May", revenue: 1890, profit: 4800 },
	{ month: "Jun", revenue: 2390, profit: 3800 },
	{ month: "Jul", revenue: 3490, profit: 4300 },
];

const barData = [
	{ name: "Mon", sales: 4000 },
	{ name: "Tue", sales: 3000 },
	{ name: "Wed", sales: 2000 },
	{ name: "Thu", sales: 2780 },
	{ name: "Fri", sales: 1890 },
	{ name: "Sat", sales: 2390 },
	{ name: "Sun", sales: 3490 },
];

const pieData = [
	{ name: "Desktop", value: 400, color: "#ec4899" },
	{ name: "Mobile", value: 300, color: "#f472b6" },
	{ name: "Tablet", value: 200, color: "#f9a8d4" },
];

const lineData = [
	{ name: "Page A", uv: 4000, pv: 2400 },
	{ name: "Page B", uv: 3000, pv: 1398 },
	{ name: "Page C", uv: 2000, pv: 9800 },
	{ name: "Page D", uv: 2780, pv: 3908 },
	{ name: "Page E", uv: 1890, pv: 4800 },
	{ name: "Page F", uv: 2390, pv: 3800 },
	{ name: "Page G", uv: 3490, pv: 4300 },
];

const recentSales = [
	{
		name: "Olivia Martin",
		email: "olivia@email.com",
		amount: "$1,999.00",
		avatar: "OM",
	},
	{
		name: "Jackson Lee",
		email: "jackson@email.com",
		amount: "$39.00",
		avatar: "JL",
	},
	{
		name: "Isabella Nguyen",
		email: "isabella@email.com",
		amount: "$299.00",
		avatar: "IN",
	},
	{
		name: "William Kim",
		email: "william@email.com",
		amount: "$99.00",
		avatar: "WK",
	},
	{
		name: "Sofia Davis",
		email: "sofia@email.com",
		amount: "$39.00",
		avatar: "SD",
	},
];

const tasks = [
	{
		id: 1,
		title: "Update documentation",
		status: "In Progress",
		priority: "High",
	},
	{
		id: 2,
		title: "Review pull requests",
		status: "Pending",
		priority: "Medium",
	},
	{
		id: 3,
		title: "Deploy to production",
		status: "Completed",
		priority: "Low",
	},
	{
		id: 4,
		title: "Fix authentication bug",
		status: "In Progress",
		priority: "High",
	},
];

const chartConfig = {
	revenue: { label: "Revenue", color: "#ec4899" },
	profit: { label: "Profit", color: "#f9a8d4" },
	sales: { label: "Sales", color: "#ec4899" },
};

function Dashboard() {
	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-2xl font-semibold">Dashboard</h1>
					<p className="text-muted-foreground">
						Welcome back! Here's your overview.
					</p>
				</div>
				<div className="flex gap-2">
					<Button variant="outline">
						<DownloadSimple />
						Export
					</Button>
					<Button>
						<Plus />
						Add New
					</Button>
				</div>
			</div>

			<Alert>
				<CheckCircle />
				<span>Your subscription has been renewed successfully.</span>
			</Alert>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<CurrencyDollar className="text-primary" />
							Total Revenue
						</CardTitle>
						<CardDescription>Monthly revenue</CardDescription>
						<CardAction>
							<Badge variant="secondary">
								<ArrowUp />
								+12.5%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardContent>
						<div className="text-3xl font-bold">$45,231.89</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Users className="text-primary" />
							Active Users
						</CardTitle>
						<CardDescription>Users this month</CardDescription>
						<CardAction>
							<Badge variant="secondary">
								<ArrowUp />
								+5.2%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardContent>
						<div className="text-3xl font-bold">2,350</div>
						<Progress value={72} className="mt-2" />
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<ShoppingCart className="text-primary" />
							Orders
						</CardTitle>
						<CardDescription>Total orders</CardDescription>
						<CardAction>
							<Badge variant="destructive">
								<ArrowDown />
								-2.4%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardContent>
						<div className="text-3xl font-bold">1,234</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<TrendUp className="text-primary" />
							Growth
						</CardTitle>
						<CardDescription>YoY growth</CardDescription>
						<CardAction>
							<Badge variant="secondary">
								<ArrowUp />
								+18.7%
							</Badge>
						</CardAction>
					</CardHeader>
					<CardContent>
						<div className="text-3xl font-bold">+24.5%</div>
					</CardContent>
				</Card>
			</div>

			<Tabs defaultValue="overview" className="space-y-4">
				<TabsList>
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="analytics">Analytics</TabsTrigger>
					<TabsTrigger value="reports">Reports</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="space-y-4">
					<div className="grid gap-4 lg:grid-cols-7">
						<Card className="lg:col-span-4">
							<CardHeader>
								<CardTitle>Revenue Overview</CardTitle>
								<CardDescription>
									Monthly revenue and profit trends
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer
									config={chartConfig}
									className="h-[300px] w-full"
								>
									<AreaChart data={areaData}>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis dataKey="month" />
										<YAxis />
										<ChartTooltip content={<ChartTooltipContent />} />
										<Area
											type="monotone"
											dataKey="revenue"
											stackId="1"
											stroke="#ec4899"
											fill="#ec4899"
											fillOpacity={0.6}
										/>
										<Area
											type="monotone"
											dataKey="profit"
											stackId="1"
											stroke="#f9a8d4"
											fill="#f9a8d4"
											fillOpacity={0.6}
										/>
									</AreaChart>
								</ChartContainer>
							</CardContent>
						</Card>

						<Card className="lg:col-span-3">
							<CardHeader>
								<CardTitle>Recent Sales</CardTitle>
								<CardDescription>You made 265 sales this month</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								{recentSales.map((sale) => (
									<div key={sale.email} className="flex items-center gap-3">
										<Avatar size="sm">
											<AvatarFallback>{sale.avatar}</AvatarFallback>
										</Avatar>
										<div className="flex-1 min-w-0">
											<div className="text-sm font-medium truncate">
												{sale.name}
											</div>
											<div className="text-xs text-muted-foreground truncate">
												{sale.email}
											</div>
										</div>
										<div className="text-sm font-medium">{sale.amount}</div>
									</div>
								))}
							</CardContent>
						</Card>
					</div>

					<div className="grid gap-4 lg:grid-cols-3">
						<Card>
							<CardHeader>
								<CardTitle>Weekly Sales</CardTitle>
								<CardDescription>Sales by day of week</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer
									config={chartConfig}
									className="h-[200px] w-full"
								>
									<BarChart data={barData}>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis dataKey="name" />
										<YAxis />
										<ChartTooltip content={<ChartTooltipContent />} />
										<Bar dataKey="sales" fill="#ec4899" radius={[4, 4, 0, 0]} />
									</BarChart>
								</ChartContainer>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Traffic Sources</CardTitle>
								<CardDescription>Visitors by device type</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer
									config={chartConfig}
									className="h-[200px] w-full"
								>
									<PieChart>
										<Pie
											data={pieData}
											cx="50%"
											cy="50%"
											innerRadius={60}
											outerRadius={80}
											dataKey="value"
										>
											{pieData.map((entry, index) => (
												<Cell key={`cell-${index}`} fill={entry.color} />
											))}
										</Pie>
										<ChartTooltip content={<ChartTooltipContent />} />
									</PieChart>
								</ChartContainer>
								<div className="flex justify-center gap-4 mt-2">
									{pieData.map((item) => (
										<div key={item.name} className="flex items-center gap-2">
											<div
												className="w-3 h-3 rounded-full"
												style={{ backgroundColor: item.color }}
											/>
											<span className="text-xs">{item.name}</span>
										</div>
									))}
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Performance</CardTitle>
								<CardDescription>Page views vs visitors</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer
									config={chartConfig}
									className="h-[200px] w-full"
								>
									<LineChart data={lineData}>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis dataKey="name" />
										<YAxis />
										<ChartTooltip content={<ChartTooltipContent />} />
										<Line type="monotone" dataKey="uv" stroke="#ec4899" />
										<Line type="monotone" dataKey="pv" stroke="#f9a8d4" />
									</LineChart>
								</ChartContainer>
							</CardContent>
						</Card>
					</div>
				</TabsContent>

				<TabsContent value="analytics" className="space-y-4">
					<Card>
						<CardHeader>
							<CardTitle>Analytics Dashboard</CardTitle>
							<CardDescription>Detailed analytics and metrics</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-6">
								<div className="space-y-2">
									<label className="text-sm font-medium">Adjust Range</label>
									<Slider defaultValue={[50]} max={100} step={1} />
								</div>
								<div className="flex items-center gap-4">
									<div className="flex items-center gap-2">
										<Checkbox id="analytics1" defaultChecked />
										<label htmlFor="analytics1" className="text-sm">
											Enable tracking
										</label>
									</div>
									<div className="flex items-center gap-2">
										<Switch id="analytics2" />
										<label htmlFor="analytics2" className="text-sm">
											Real-time updates
										</label>
									</div>
								</div>
								<div className="grid grid-cols-3 gap-4">
									<div className="space-y-2">
										<Skeleton className="h-4 w-full" />
										<Skeleton className="h-4 w-3/4" />
									</div>
									<div className="space-y-2">
										<Skeleton className="h-4 w-full" />
										<Skeleton className="h-4 w-3/4" />
									</div>
									<div className="space-y-2">
										<Skeleton className="h-4 w-full" />
										<Skeleton className="h-4 w-3/4" />
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="reports" className="space-y-4">
					<Card>
						<CardHeader>
							<CardTitle>Generated Reports</CardTitle>
							<CardDescription>View and download your reports</CardDescription>
						</CardHeader>
						<CardContent>
							<Alert>
								<Warning />
								<span>
									No reports generated yet. Click "Export" above to create one.
								</span>
							</Alert>
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>

			<div className="grid gap-4 lg:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Recent Tasks</CardTitle>
						<CardDescription>
							Your latest tasks and their status
						</CardDescription>
						<CardAction>
							<Button variant="ghost" size="icon-sm">
								<DotsThree />
							</Button>
						</CardAction>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Task</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Priority</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{tasks.map((task) => (
									<TableRow key={task.id}>
										<TableCell className="font-medium">{task.title}</TableCell>
										<TableCell>
											<Badge
												variant={
													task.status === "Completed"
														? "default"
														: task.status === "In Progress"
															? "secondary"
															: "outline"
												}
											>
												{task.status}
											</Badge>
										</TableCell>
										<TableCell>
											<Badge
												variant={
													task.priority === "High"
														? "destructive"
														: task.priority === "Medium"
															? "secondary"
															: "outline"
												}
											>
												{task.priority}
											</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</CardContent>
					<CardFooter>
						<Button variant="outline" className="w-full">
							View All Tasks
						</Button>
					</CardFooter>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Team Members</CardTitle>
						<CardDescription>People working on this project</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<Avatar>
										<AvatarImage src="https://github.com/shadcn.png" />
										<AvatarFallback>CN</AvatarFallback>
									</Avatar>
									<div>
										<div className="font-medium">Shad CN</div>
										<div className="text-xs text-muted-foreground">
											Lead Developer
										</div>
									</div>
								</div>
								<Badge variant="secondary">Active</Badge>
							</div>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<Avatar>
										<AvatarFallback>JD</AvatarFallback>
									</Avatar>
									<div>
										<div className="font-medium">Jane Doe</div>
										<div className="text-xs text-muted-foreground">
											Designer
										</div>
									</div>
								</div>
								<Badge variant="secondary">Active</Badge>
							</div>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<AvatarGroup>
										<Avatar>
											<AvatarFallback>+3</AvatarFallback>
										</Avatar>
										<Avatar>
											<AvatarFallback>AB</AvatarFallback>
										</Avatar>
										<Avatar>
											<AvatarFallback>CD</AvatarFallback>
										</Avatar>
										<AvatarGroupCount>3+</AvatarGroupCount>
									</AvatarGroup>
									<div>
										<div className="font-medium">More Team Members</div>
										<div className="text-xs text-muted-foreground">
											View all
										</div>
									</div>
								</div>
							</div>
						</div>
					</CardContent>
					<CardFooter>
						<Button variant="outline" className="w-full">
							<Plus />
							Add Team Member
						</Button>
					</CardFooter>
				</Card>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>Activity Feed</CardTitle>
					<CardDescription>Recent activity from your team</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<Spinner className="size-6" />
						<span className="ml-2 text-muted-foreground">
							Loading activity...
						</span>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}

export default Dashboard;
