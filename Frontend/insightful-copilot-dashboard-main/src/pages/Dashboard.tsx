import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import API_BASE from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const transactionData = [
  { name: "Mon", value: 0 },
  { name: "Tue", value: 0 },
  { name: "Wed", value: 0 },
  { name: "Thu", value: 0 },
  { name: "Fri", value: 0 },
  { name: "Sat", value: 0 },
  { name: "Sun", value: 0 },
];

const riskData = [
  { name: "Low", value: 0, color: "hsl(142, 76%, 36%)" },
  { name: "Medium", value: 0, color: "hsl(38, 92%, 50%)" },
  { name: "High", value: 0, color: "hsl(0, 84%, 60%)" },
];

const recentAlerts = [];

const stats = [
  {
    title: "Total Transactions",
    value: "$0",
    change: "0%",
    trend: "up",
    color: "gradient-primary",
  },
  {
    title: "Compliance Score",
    value: "0%",
    change: "0%",
    trend: "up",
    color: "gradient-success",
  },
  {
    title: "Active Alerts",
    value: "0",
    change: "0",
    trend: "down",
    color: "gradient-warning",
  },
  {
    title: "High Risk Cases",
    value: "0",
    change: "0",
    trend: "up",
    color: "gradient-danger",
  },
];

export default function Dashboard() {
  // ✅ ADDED (STATE)
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  // ✅ ADDED (FUNCTION)
  const askCopilot = async () => {
    const res = await fetch(`${API_BASE}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: message,
      }),
    });
    const data = await res.json();
    setResponse(data.response || "No response received");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Here's what's happening with your compliance today.
          </p>
        </div>
        <Button>
          View Full Report
          <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className={`stat-card ${stat.color} text-primary-foreground`}>
            <CardContent className="p-6">
              <p className="text-sm opacity-90 mb-1">{stat.title}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold">{stat.value}</p>
                <div className="flex items-center gap-1 text-sm">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  {stat.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Transaction Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={transactionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#c7d2fe" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground">
              No data available
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground">
            No alerts at this time
          </div>
        </CardContent>
      </Card>

      {/* ✅ ADDED: AI COPILOT (MINIMAL, SAFE) */}
      <Card>
        <CardHeader>
          <CardTitle>AI Compliance Copilot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about tax, compliance, risk..."
            className="w-full border p-2 rounded"
          />
          <Button onClick={askCopilot}>Ask Copilot</Button>
          {response && (
            <div className="p-3 bg-muted rounded">
              <strong>Copilot:</strong> {response}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
