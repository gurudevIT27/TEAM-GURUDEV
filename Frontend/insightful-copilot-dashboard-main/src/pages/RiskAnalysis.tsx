import { useState } from "react";
import {
  AlertTriangle,
  Shield,
  TrendingUp,
  TrendingDown,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import API_BASE from "@/services/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const riskTrends = [
  { month: "Aug", high: 12, medium: 25, low: 63 },
  { month: "Sep", high: 8, medium: 22, low: 70 },
  { month: "Oct", high: 15, medium: 28, low: 57 },
  { month: "Nov", high: 10, medium: 20, low: 70 },
  { month: "Dec", high: 6, medium: 18, low: 76 },
  { month: "Jan", high: 8, medium: 22, low: 70 },
];

const activeAlerts = [
  {
    id: 1,
    severity: "critical",
    title: "Suspicious Wire Transfer Pattern",
    description: "Multiple large transfers to high-risk jurisdiction",
    time: "5 min ago",
    entity: "ABC Holdings Ltd",
    amount: "$250,000",
  },
  {
    id: 2,
    severity: "high",
    title: "Structuring Alert",
    description: "Multiple transactions just below reporting threshold",
    time: "23 min ago",
    entity: "John Smith",
    amount: "$29,800",
  },
  {
    id: 3,
    severity: "medium",
    title: "Unusual Transaction Volume",
    description: "Transaction volume 300% above normal for this account",
    time: "1 hour ago",
    entity: "Tech Solutions Inc",
    amount: "$175,000",
  },
  {
    id: 4,
    severity: "low",
    title: "New High-Value Customer",
    description: "Enhanced due diligence required for new relationship",
    time: "2 hours ago",
    entity: "Global Trade Corp",
    amount: "$500,000",
  },
];

const riskCategories = [
  { name: "Transaction Monitoring", score: 92, status: "good" },
  { name: "Customer Due Diligence", score: 78, status: "warning" },
  { name: "Sanctions Screening", score: 95, status: "good" },
  { name: "PEP Screening", score: 88, status: "good" },
  { name: "Adverse Media", score: 65, status: "critical" },
];

export default function RiskAnalysis() {
  const [analytics, setAnalytics] = useState(null);

  const getSeverityStyles = (severity: string) => {
    const styles: Record<string, string> = {
      critical: "bg-destructive text-destructive-foreground",
      high: "bg-destructive/80 text-destructive-foreground",
      medium: "bg-warning text-warning-foreground",
      low: "bg-info text-info-foreground",
    };
    return styles[severity] || "";
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 70) return "text-warning";
    return "text-destructive";
  };

  const handleFilter = (range: string) => {
    fetch(`${API_BASE}/analytics?range=${range}`)
      .then((res) => res.json())
      .then(setAnalytics)
      .catch(() => {});
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Risk Analysis & Alerts</h1>
          <p className="text-muted-foreground">
            Monitor and manage compliance risks in real-time
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Configure Rules</Button>
          <Button>Generate Risk Report</Button>
        </div>
      </div>

      {/* Risk Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical Alerts</p>
                <p className="text-3xl font-bold">3</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-destructive/20 flex items-center justify-center">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-warning">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Risk</p>
                <p className="text-3xl font-bold">8</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-warning/20 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-info">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Under Review</p>
                <p className="text-3xl font-bold">24</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-info/20 flex items-center justify-center">
                <Clock className="h-6 w-6 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolved Today</p>
                <p className="text-3xl font-bold">15</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Trends (6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={riskTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(220, 9%, 46%)" />
                <YAxis stroke="hsl(220, 9%, 46%)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 13%, 91%)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="high" stackId="a" fill="hsl(0, 84%, 60%)" name="High" />
                <Bar dataKey="medium" stackId="a" fill="hsl(38, 92%, 50%)" name="Medium" />
                <Bar dataKey="low" stackId="a" fill="hsl(142, 76%, 36%)" name="Low" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {riskCategories.map((category) => (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{category.name}</span>
                  <span className={`font-bold ${getScoreColor(category.score)}`}>
                    {category.score}%
                  </span>
                </div>
                <Progress
                  value={category.score}
                  className={`h-2 ${
                    category.score >= 90
                      ? "[&>div]:bg-success"
                      : category.score >= 70
                      ? "[&>div]:bg-warning"
                      : "[&>div]:bg-destructive"
                  }`}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Active Alerts
            <Button variant="outline" size="sm">
              View All Alerts
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <Badge className={getSeverityStyles(alert.severity)}>
                  {alert.severity}
                </Badge>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {alert.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        <span className="text-muted-foreground">
                          Entity: <span className="text-foreground">{alert.entity}</span>
                        </span>
                        <span className="text-muted-foreground">
                          Amount: <span className="text-foreground">{alert.amount}</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    Review
                  </Button>
                  <Button size="sm">Investigate</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
