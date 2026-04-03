"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Users,
  Award,
} from "lucide-react";

const burnoutData = [
  { month: "Jan", score: 68 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 65 },
  { month: "Apr", score: 58 },
  { month: "May", score: 52 },
  { month: "Jun", score: 48 },
];

const performanceData = [
  { team: "Eng", score: 82 },
  { team: "Sales", score: 78 },
  { team: "Mkt", score: 85 },
  { team: "Ops", score: 74 },
  { team: "HR", score: 88 },
];

const employees = [
  {
    name: "Sarah Chen",
    role: "Senior Engineer",
    department: "Engineering",
    burnoutRisk: "High",
    performance: 92,
  },
  {
    name: "Michael Roberts",
    role: "Sales Manager",
    department: "Sales",
    burnoutRisk: "Low",
    performance: 88,
  },
  {
    name: "Emily Johnson",
    role: "Product Designer",
    department: "Design",
    burnoutRisk: "Medium",
    performance: 85,
  },
  {
    name: "David Kim",
    role: "DevOps Lead",
    department: "Engineering",
    burnoutRisk: "High",
    performance: 79,
  },
  {
    name: "Lisa Martinez",
    role: "HR Specialist",
    department: "Human Resources",
    burnoutRisk: "Low",
    performance: 94,
  },
];

export function FullDashboardSection() {
  return (
    <section id="dashboard" className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Dashboard Preview
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See how BurnoutEWS helps you monitor and improve workforce health
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 blur-2xl" />
          <div className="relative rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <span className="text-sm text-muted-foreground">
                BurnoutEWS Dashboard
              </span>
            </div>

            <div className="mb-6 grid gap-4 md:grid-cols-4">
              <div className="rounded-lg bg-secondary p-4">
                <div className="flex items-center justify-between">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs text-green-500">+12%</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground">1,284</p>
                <p className="text-sm text-muted-foreground">Total Employees</p>
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <div className="flex items-center justify-between">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <span className="text-xs text-green-500">-8%</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground">47</p>
                <p className="text-sm text-muted-foreground">At Risk</p>
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <div className="flex items-center justify-between">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-xs text-green-500">+5%</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground">78%</p>
                <p className="text-sm text-muted-foreground">Avg Performance</p>
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <div className="flex items-center justify-between">
                  <Award className="h-5 w-5 text-accent" />
                  <span className="text-xs text-primary">New</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground">23</p>
                <p className="text-sm text-muted-foreground">Promotion Ready</p>
              </div>
            </div>

            <div className="mb-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-border bg-secondary p-4">
                <h4 className="mb-4 font-medium text-foreground">
                  Burnout Risk Trend
                </h4>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={burnoutData}>
                      <defs>
                        <linearGradient
                          id="burnoutGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#6366f1"
                            stopOpacity={0.4}
                          />
                          <stop
                            offset="100%"
                            stopColor="#6366f1"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#71717a", fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#71717a", fontSize: 12 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#12121a",
                          border: "1px solid #27272a",
                          borderRadius: "8px",
                        }}
                        labelStyle={{ color: "#fafafa" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fill="url(#burnoutGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-green-500">
                  <TrendingDown className="h-4 w-4" />
                  <span>Burnout risk decreased by 29% over 6 months</span>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-secondary p-4">
                <h4 className="mb-4 font-medium text-foreground">
                  Team Performance
                </h4>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData}>
                      <XAxis
                        dataKey="team"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#71717a", fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#71717a", fontSize: 12 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#12121a",
                          border: "1px solid #27272a",
                          borderRadius: "8px",
                        }}
                        labelStyle={{ color: "#fafafa" }}
                      />
                      <Bar dataKey="score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-primary">
                  <TrendingUp className="h-4 w-4" />
                  <span>HR team leading with 88% performance score</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-secondary p-4">
              <h4 className="mb-4 font-medium text-foreground">
                Employee Watchlist
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border text-left text-sm text-muted-foreground">
                      <th className="pb-3 font-medium">Employee</th>
                      <th className="pb-3 font-medium">Department</th>
                      <th className="pb-3 font-medium">Burnout Risk</th>
                      <th className="pb-3 font-medium">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((employee, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/50 last:border-0"
                      >
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-muted" />
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {employee.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {employee.role}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 text-sm text-muted-foreground">
                          {employee.department}
                        </td>
                        <td className="py-3">
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                              employee.burnoutRisk === "High"
                                ? "bg-red-500/10 text-red-500"
                                : employee.burnoutRisk === "Medium"
                                  ? "bg-amber-500/10 text-amber-500"
                                  : "bg-green-500/10 text-green-500"
                            }`}
                          >
                            {employee.burnoutRisk}
                          </span>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-16 overflow-hidden rounded-full bg-muted">
                              <div
                                className="h-full bg-primary"
                                style={{ width: `${employee.performance}%` }}
                              />
                            </div>
                            <span className="text-sm text-foreground">
                              {employee.performance}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
