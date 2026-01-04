import { useState, useEffect } from "react";
import API_BASE from "@/services/api";
import {
  Search,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  MoreHorizontal,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialTransactions = [
  {
    id: "TXN001",
    type: "outgoing",
    description: "Wire Transfer to ABC Corp",
    amount: "-$45,000.00",
    status: "completed",
    risk: "low",
    date: "Jan 3, 2026",
    time: "10:34 AM",
  },
  {
    id: "TXN002",
    type: "incoming",
    description: "Payment from Client XYZ",
    amount: "+$12,500.00",
    status: "completed",
    risk: "low",
    date: "Jan 3, 2026",
    time: "09:15 AM",
  },
  {
    id: "TXN003",
    type: "outgoing",
    description: "International Transfer",
    amount: "-$78,200.00",
    status: "pending",
    risk: "high",
    date: "Jan 2, 2026",
    time: "04:22 PM",
  },
  {
    id: "TXN004",
    type: "incoming",
    description: "Refund Processing",
    amount: "+$2,340.00",
    status: "completed",
    risk: "low",
    date: "Jan 2, 2026",
    time: "02:10 PM",
  },
  {
    id: "TXN005",
    type: "outgoing",
    description: "Vendor Payment",
    amount: "-$15,750.00",
    status: "flagged",
    risk: "medium",
    date: "Jan 2, 2026",
    time: "11:45 AM",
  },
  {
    id: "TXN006",
    type: "outgoing",
    description: "Cash Withdrawal",
    amount: "-$9,999.00",
    status: "review",
    risk: "medium",
    date: "Jan 1, 2026",
    time: "03:30 PM",
  },
];

const stats = [
  { label: "Total Volume", value: "$2.4M", change: "+18%" },
  { label: "Pending Review", value: "24", change: "-3" },
  { label: "Flagged", value: "5", change: "+2" },
  { label: "Completed Today", value: "156", change: "+12" },
];

export default function Transactions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [transactions, setTransactions] = useState(initialTransactions);

  useEffect(() => {
    fetch(`${API_BASE}/transactions/`)
      .then((res) => res.json())
      .then(setTransactions)
      .catch(() => {});
  }, []);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      completed: "bg-success/20 text-success border-success/30",
      pending: "bg-warning/20 text-warning border-warning/30",
      flagged: "bg-destructive/20 text-destructive border-destructive/30",
      review: "bg-info/20 text-info border-info/30",
    };
    return variants[status] || "";
  };

  const getRiskBadge = (risk: string) => {
    const variants: Record<string, string> = {
      low: "bg-success/10 text-success",
      medium: "bg-warning/10 text-warning",
      high: "bg-destructive/10 text-destructive",
    };
    return variants[risk] || "";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Transactions & Activity</h1>
          <p className="text-muted-foreground">
            Monitor and review all financial transactions
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className="flex items-end justify-between mt-2">
                <p className="text-2xl font-bold">{stat.value}</p>
                <span className="text-sm text-muted-foreground">
                  {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="review">Under Review</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Transaction
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Risk
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Date
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr
                    key={txn.id}
                    className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            txn.type === "incoming"
                              ? "bg-success/20 text-success"
                              : "bg-destructive/20 text-destructive"
                          }`}
                        >
                          {txn.type === "incoming" ? (
                            <ArrowDownLeft className="h-5 w-5" />
                          ) : (
                            <ArrowUpRight className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{txn.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {txn.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`font-semibold ${
                          txn.type === "incoming"
                            ? "text-success"
                            : "text-foreground"
                        }`}
                      >
                        {txn.amount}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge
                        variant="outline"
                        className={getStatusBadge(txn.status)}
                      >
                        {txn.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getRiskBadge(txn.risk)}>
                        {txn.risk}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm">{txn.date}</p>
                      <p className="text-xs text-muted-foreground">{txn.time}</p>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
