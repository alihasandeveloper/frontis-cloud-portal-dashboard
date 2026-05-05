"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  Globe, 
  Shield, 
  Zap, 
  Activity, 
  RefreshCw, 
  ArrowUpRight,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  ChevronDown
} from "lucide-react";
import Link from "next/link";
import { useSites } from "@/hooks/use-sites";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { sites, isLoading } = useSites();

  const totalSites = sites.length;
  const productionSites = sites.filter(s => s.status === "production").length;
  const stagingSites = sites.filter(s => s.status === "staging").length;

  const stats = [
    {
      title: "Total Sites",
      value: isLoading ? "..." : totalSites.toString(),
      description: "All managed domains",
      icon: Globe,
      color: "text-blue-500",
      href: "/sites"
    },
    {
      title: "Production",
      value: isLoading ? "..." : productionSites.toString(),
      description: "Live instances",
      icon: ShieldCheck,
      color: "text-green-500"
    },
    {
      title: "Staging",
      value: isLoading ? "..." : stagingSites.toString(),
      description: "Dev & Test",
      icon: Zap,
      color: "text-yellow-500"
    },
    {
      title: "Security",
      value: "Secure",
      description: "0 threats",
      icon: Shield,
      color: "text-purple-500"
    },
  ];

  return (
    <div className="space-y-5 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-xs text-muted-foreground">
            Manage your SaaS sites and infrastructure.
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.title}>
            {stat.href ? (
              <Link href={stat.href} className="block transition-all hover:-translate-y-1">
                <Card className="border-border hover:border-primary/50 cursor-pointer overflow-hidden relative group h-full">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5 pt-4 px-4">
                    <CardTitle className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={cn("h-3.5 w-3.5", stat.color)} />
                  </CardHeader>
                  <CardContent className="px-4 pb-4">
                    <div className="text-xl font-black">{stat.value}</div>
                    <p className="text-[10px] font-medium text-muted-foreground">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ) : (
              <Card className="border-border h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1.5 pt-4 px-4">
                  <CardTitle className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={cn("h-3.5 w-3.5", stat.color)} />
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <div className="text-xl font-black">{stat.value}</div>
                  <p className="text-[10px] font-medium text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Monitoring Card */}
        <Card className="col-span-4 shadow-none">
          <CardHeader className="py-4 px-5 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  Infrastructure Monitoring
                </CardTitle>
                <CardDescription className="text-[11px]">Real-time status of services</CardDescription>
              </div>
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 text-[9px] font-bold">ALL SYSTEMS LIVE</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-5">
             <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border border-border bg-muted/20 flex items-center justify-between">
                   <div className="space-y-0.5">
                      <span className="text-[9px] font-bold uppercase text-muted-foreground">Global Uptime</span>
                      <p className="text-lg font-bold tracking-tight">99.98%</p>
                   </div>
                   <div className="h-8 w-12 bg-green-500/10 rounded flex items-center justify-center">
                      <div className="flex gap-0.5 items-end h-4">
                         {[3, 5, 4, 6, 5].map((h, i) => <div key={i} className="w-1 bg-green-500 rounded-t" style={{height: `${h*20}%`}} />)}
                      </div>
                   </div>
                </div>
                <div className="p-3 rounded-lg border border-border bg-muted/20 flex items-center justify-between">
                   <div className="space-y-0.5">
                      <span className="text-[9px] font-bold uppercase text-muted-foreground">Sync Latency</span>
                      <p className="text-lg font-bold tracking-tight">240ms</p>
                   </div>
                   <div className="h-8 w-12 bg-blue-500/10 rounded flex items-center justify-center text-[10px] font-bold text-blue-500">
                      GOOD
                   </div>
                </div>
             </div>

             <div className="space-y-3">
                <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Recent Sync Activity</p>
                <div className="grid gap-2">
                   {sites.slice(0, 3).map((site) => (
                      <div key={site.id} className="flex items-center justify-between p-2.5 rounded-lg border border-border/60 bg-background/50 hover:bg-muted/10 transition-colors">
                         <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                               <RefreshCw className="h-3.5 w-3.5 text-primary" />
                            </div>
                            <div className="min-w-0">
                               <p className="font-bold text-[11px] truncate">{site.title}</p>
                               <p className="text-[9px] text-muted-foreground truncate">{site.domain}</p>
                            </div>
                         </div>
                         <div className="text-right shrink-0">
                            <p className="text-[10px] font-bold text-green-500">Synced</p>
                            <p className="text-[9px] text-muted-foreground">2m ago</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </CardContent>
        </Card>

        {/* Deployments Card */}
        <Card className="col-span-3 shadow-none">
          <CardHeader className="py-4 px-5 border-b border-border/50">
            <CardTitle className="text-sm flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-primary" />
              Deployment Pipeline
            </CardTitle>
            <CardDescription className="text-[11px]">Latest branch updates</CardDescription>
          </CardHeader>
          <CardContent className="p-5 flex flex-col justify-between h-[calc(100%-65px)]">
             <div className="space-y-4">
                {sites.slice(0, 4).map((site) => (
                   <div key={site.id} className="flex items-center gap-3 group">
                      <div className="relative">
                         <div className="h-8 w-8 rounded bg-muted flex items-center justify-center border border-border group-hover:border-primary/50 transition-colors">
                            <Globe className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                         </div>
                         <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-background border border-border flex items-center justify-center">
                            <CheckCircle2 className="h-2 w-2 text-green-500" />
                         </div>
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-[11px] font-bold truncate">{site.title}</p>
                         <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
                            <span className="font-mono text-primary bg-primary/5 px-1 rounded truncate max-w-[80px]">{site.github_branch || "main"}</span>
                            <span>•</span>
                            <span className="font-medium text-foreground/70">Build #{(site.id * 123) % 999}</span>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
             
             <div className="mt-6">
                <Link href="/sites" className="block">
                  <Button variant="outline" className="w-full text-[10px] font-bold h-8 gap-2 bg-muted/20 border-border hover:bg-muted/40">
                      View All Projects <ChevronDown className="h-3 w-3" />
                  </Button>
                </Link>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
