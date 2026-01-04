import { useState, useEffect } from "react";
import {
  FileText,
  Download,
  Calendar,
  Filter,
  MoreHorizontal,
  Eye,
  Trash2,
  Share2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import API_BASE from "@/services/api";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const reports = [
  {
    id: 1,
    name: "Q4 2025 Compliance Report",
    type: "Quarterly",
    status: "completed",
    date: "Dec 31, 2025",
    size: "2.4 MB",
    format: "PDF",
  },
  {
    id: 2,
    name: "Monthly Transaction Summary - December",
    type: "Monthly",
    status: "completed",
    date: "Jan 1, 2026",
    size: "1.8 MB",
    format: "PDF",
  },
  {
    id: 3,
    name: "SAR Filing Report - Week 1",
    type: "Weekly",
    status: "completed",
    date: "Jan 2, 2026",
    size: "856 KB",
    format: "PDF",
  },
  {
    id: 4,
    name: "Risk Analysis Export",
    type: "Custom",
    status: "generating",
    date: "Jan 3, 2026",
    size: "-",
    format: "Excel",
  },
  {
    id: 5,
    name: "Annual AML Compliance Summary 2025",
    type: "Annual",
    status: "completed",
    date: "Dec 30, 2025",
    size: "5.2 MB",
    format: "PDF",
  },
  {
    id: 6,
    name: "Customer Due Diligence Audit",
    type: "Audit",
    status: "completed",
    date: "Dec 28, 2025",
    size: "3.1 MB",
    format: "PDF",
  },
];

const reportTemplates = [
  { name: "Suspicious Activity Report", downloads: 234 },
  { name: "Currency Transaction Report", downloads: 189 },
  { name: "Customer Risk Assessment", downloads: 156 },
  { name: "Compliance Checklist", downloads: 142 },
];

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/reports/`)
      .then((res) => res.json())
      .then(setReports)
      .catch(() => {});
  }, []);

  const handleGenerateReport = async (type: string) => {
    setIsLoading(true);
    const res = await fetch(`${API_BASE}/reports/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    })
      .then((r) => r.json())
      .catch(() => ({}));
    setIsLoading(false);
  };

  const getStatusBadge = (status: string) => {
    if (status === "completed") {
      return "bg-success/20 text-success border-success/30";
    }
    return "bg-warning/20 text-warning border-warning/30";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Downloads</h1>
          <p className="text-muted-foreground">
            Generate, view, and download compliance reports
          </p>
        </div>
        <Button onClick={() => handleGenerateReport("custom")} disabled={isLoading}>
          <FileText className="mr-2 h-4 w-4" />
          {isLoading ? "Generating..." : "Generate New Report"}
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total Reports</p>
            <p className="text-3xl font-bold mt-1">156</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">This Month</p>
            <p className="text-3xl font-bold mt-1">12</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-3xl font-bold mt-1">3</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Downloads</p>
            <p className="text-3xl font-bold mt-1">1.2K</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <Input placeholder="Search reports..." className="flex-1 min-w-[200px]" />
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  Date Range
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reports Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{report.name}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={getStatusBadge(report.status)}
                    >
                      {report.status}
                    </Badge>
                    <Badge variant="secondary">{report.format}</Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Generate */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Generate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={() => handleGenerateReport("monthly")}>
                <FileText className="mr-2 h-4 w-4" />
                Monthly Summary
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => handleGenerateReport("transaction")}>
                <FileText className="mr-2 h-4 w-4" />
                Transaction Export
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => handleGenerateReport("risk")}>
                <FileText className="mr-2 h-4 w-4" />
                Risk Assessment
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={() => handleGenerateReport("audit")}>
                <FileText className="mr-2 h-4 w-4" />
                Audit Trail
              </Button>
            </CardContent>
          </Card>

          {/* Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {reportTemplates.map((template, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium">{template.name}</span>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Download className="h-3 w-3" />
                    <span className="text-xs">{template.downloads}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
