import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  FileText,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const calendarEvents = [
  {
    date: 7,
    title: "SAR Filing Deadline",
    type: "deadline",
    color: "bg-destructive",
  },
  {
    date: 10,
    title: "Quarterly Audit Review",
    type: "meeting",
    color: "bg-primary",
  },
  {
    date: 14,
    title: "CTR Submission",
    type: "deadline",
    color: "bg-warning",
  },
  {
    date: 18,
    title: "Board Compliance Report",
    type: "report",
    color: "bg-success",
  },
  {
    date: 22,
    title: "AML Training Session",
    type: "training",
    color: "bg-info",
  },
];

const upcomingTasks = [
  {
    id: 1,
    title: "Review pending SAR filings",
    dueDate: "Jan 5, 2026",
    priority: "high",
    assignee: "JD",
  },
  {
    id: 2,
    title: "Complete KYC updates for 5 clients",
    dueDate: "Jan 7, 2026",
    priority: "medium",
    assignee: "AS",
  },
  {
    id: 3,
    title: "Prepare quarterly compliance report",
    dueDate: "Jan 10, 2026",
    priority: "high",
    assignee: "MK",
  },
  {
    id: 4,
    title: "Update transaction monitoring rules",
    dueDate: "Jan 12, 2026",
    priority: "low",
    assignee: "JD",
  },
  {
    id: 5,
    title: "Sanctions list screening",
    dueDate: "Jan 14, 2026",
    priority: "medium",
    assignee: "RB",
  },
];

const recentActivity = [
  {
    id: 1,
    action: "Completed CTR filing",
    user: "John Doe",
    time: "2 hours ago",
    type: "success",
  },
  {
    id: 2,
    action: "SAR approved and filed",
    user: "Alice Smith",
    time: "5 hours ago",
    type: "success",
  },
  {
    id: 3,
    action: "New high-risk alert assigned",
    user: "System",
    time: "1 day ago",
    type: "warning",
  },
  {
    id: 4,
    action: "Quarterly review scheduled",
    user: "Manager",
    time: "1 day ago",
    type: "info",
  },
];

export default function ComplianceCalendar() {
  const [currentMonth] = useState("January 2026");

  const getPriorityBadge = (priority: string) => {
    const styles: Record<string, string> = {
      high: "bg-destructive/20 text-destructive",
      medium: "bg-warning/20 text-warning",
      low: "bg-success/20 text-success",
    };
    return styles[priority] || "";
  };

  // Generate calendar days
  const daysInMonth = 31;
  const firstDayOffset = 3; // Wednesday for Jan 2026
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOffset }, (_, i) => i);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Compliance Calendar</h1>
          <p className="text-muted-foreground">
            Track deadlines, audits, and compliance tasks
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">{currentMonth}</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Days header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-muted-foreground py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {emptyDays.map((i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {days.map((day) => {
                const event = calendarEvents.find((e) => e.date === day);
                const isToday = day === 3;
                return (
                  <div
                    key={day}
                    className={`aspect-square p-1 rounded-lg border transition-colors hover:bg-muted cursor-pointer ${
                      isToday
                        ? "border-primary bg-primary/5"
                        : "border-transparent"
                    }`}
                  >
                    <div
                      className={`text-sm mb-1 ${
                        isToday ? "font-bold text-primary" : ""
                      }`}
                    >
                      {day}
                    </div>
                    {event && (
                      <div
                        className={`text-[10px] p-1 rounded truncate text-white ${event.color}`}
                      >
                        {event.title}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-destructive" />
                <span className="text-sm text-muted-foreground">Deadline</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary" />
                <span className="text-sm text-muted-foreground">Meeting</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-success" />
                <span className="text-sm text-muted-foreground">Report</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-info" />
                <span className="text-sm text-muted-foreground">Training</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Upcoming Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                      {task.assignee}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {task.dueDate}
                      </span>
                      <Badge className={getPriorityBadge(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 py-2"
                >
                  <div
                    className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full ${
                      activity.type === "success"
                        ? "bg-success/20 text-success"
                        : activity.type === "warning"
                        ? "bg-warning/20 text-warning"
                        : "bg-info/20 text-info"
                    }`}
                  >
                    {activity.type === "success" ? (
                      <CheckCircle className="h-3 w-3" />
                    ) : activity.type === "warning" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <FileText className="h-3 w-3" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.user} • {activity.time}
                    </p>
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
