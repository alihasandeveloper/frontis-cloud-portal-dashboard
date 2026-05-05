"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { CalendarIcon, TrendingUp } from "lucide-react";
import { format, subDays, eachDayOfInterval, startOfDay } from "date-fns";
import type { DateRange } from "react-day-picker";

// Generate realistic-looking mock visitor data
function generateVisitData(from: Date, to: Date) {
  return eachDayOfInterval({ start: from, end: to }).map((date) => {
    const dayOfWeek = date.getDay();
    const base = dayOfWeek === 0 || dayOfWeek === 6 ? 40 : 90;
    const visits = Math.floor(base + Math.random() * 120);
    const pageviews = Math.floor(visits * (1.5 + Math.random()));
    return {
      date: format(date, "MMM d"),
      visits,
      pageviews,
    };
  });
}

const CHART_COLORS = {
  visits: "#3b82f6",      // blue-500
  pageviews: "#8b5cf6",  // violet-500
};

const chartConfig: ChartConfig = {
  visits: {
    label: "Visits",
    color: CHART_COLORS.visits,
  },
  pageviews: {
    label: "Pageviews",
    color: CHART_COLORS.pageviews,
  },
};

const PRESETS = [
  { label: "Last 7 days", days: 7 },
  { label: "Last 14 days", days: 14 },
  { label: "Last 30 days", days: 30 },
];

export function VisitsChart() {
  const [activePreset, setActivePreset] = useState(30);
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 29),
    to: new Date(),
  });
  const [calendarOpen, setCalendarOpen] = useState(false);

  const data = useMemo(() => {
    const from = dateRange?.from ?? subDays(new Date(), 29);
    const to = dateRange?.to ?? new Date();
    return generateVisitData(startOfDay(from), startOfDay(to));
  }, [dateRange]);

  const totalVisits = data.reduce((s, d) => s + d.visits, 0);
  const totalPageviews = data.reduce((s, d) => s + d.pageviews, 0);

  const handlePreset = (days: number) => {
    setActivePreset(days);
    setDateRange({ from: subDays(new Date(), days - 1), to: new Date() });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-sm flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Site Visits
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              {dateRange?.from && dateRange?.to
                ? `${format(dateRange.from, "MMM d, yyyy")} — ${format(dateRange.to, "MMM d, yyyy")}`
                : "Select a date range"}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {PRESETS.map((p) => (
              <Button
                key={p.days}
                variant={activePreset === p.days ? "default" : "outline"}
                size="sm"
                className="h-7 text-xs"
                onClick={() => handlePreset(p.days)}
              >
                {p.label}
              </Button>
            ))}

            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5">
                  <CalendarIcon className="h-3 w-3" />
                  Custom
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={(range) => {
                    setDateRange(range);
                    setActivePreset(0);
                    if (range?.from && range?.to) setCalendarOpen(false);
                  }}
                  numberOfMonths={2}
                  disabled={{ after: new Date() }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Summary stats */}
        <div className="flex gap-6 pt-2">
          <div>
            <p className="text-2xl font-bold">{totalVisits.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: CHART_COLORS.visits }} />
              Total Visits
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold">{totalPageviews.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: CHART_COLORS.pageviews }} />
              Pageviews
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
              <defs>
                <linearGradient id="visitsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.visits} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={CHART_COLORS.visits} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pageviewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.pageviews} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={CHART_COLORS.pageviews} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "#6b7280" }}
                tickLine={false}
                axisLine={false}
                interval={Math.floor(data.length / 6)}
                padding={{ left: 8, right: 8 }}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#6b7280" }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="pageviews"
                stroke={CHART_COLORS.pageviews}
                strokeWidth={1.5}
                fill="url(#pageviewsGrad)"
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke={CHART_COLORS.visits}
                strokeWidth={2}
                fill="url(#visitsGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
