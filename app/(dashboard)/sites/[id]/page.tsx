"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useSites } from "@/hooks/use-sites";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  LayoutDashboard,
  Globe,
  ScanLine,
  Database,
  Activity,
  Settings,
  ExternalLink,
  ChevronRight,
  RefreshCw,
  Shield,
  ShieldAlert,
  HardDrive,
  Cpu,
  MemoryStick,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Edit,
  ArrowLeft,
  GitBranch,
  Code2,
  Zap,
  Calendar,
  User,
  Fingerprint,
  KeyRound,
  Trash2,
  Monitor,
  Rocket,
  Search,
  Server,
  Cloud,
  Code,
  Lock,
  Globe2,
  Clock,
  History as HistoryIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { VisitsChart } from "@/components/sites/visits-chart";
import { format } from "date-fns";
import { useRouter } from "next/navigation";

function WordPressIcon(props: any) {
  return (
    <svg
      {...props}
      viewBox="0 0 512 512"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <path d="M256.004,0C114.8,0.008,0.025,114.801,0,255.996C0.025,397.183,114.8,511.975,256.004,512   C397.191,511.975,511.984,397.183,512,255.996C511.984,114.801,397.191,0.008,256.004,0z M420.735,420.72   c-42.256,42.241-100.456,68.354-164.731,68.362c-64.284-0.008-122.491-26.121-164.732-68.362   c-42.24-42.241-68.345-100.456-68.354-164.724c0.008-64.276,26.114-122.475,68.354-164.731   C133.513,49.04,191.72,22.927,256.004,22.918c64.276,0.008,122.475,26.122,164.731,68.346   c42.224,42.256,68.338,100.447,68.346,164.731C489.073,320.264,462.96,378.479,420.735,420.72z" />
        <path d="M72.03,173.859h-1.445c-11.141,25.118-17.37,52.885-17.37,82.137c0,79.817,46.109,148.821,113.138,181.918   L72.039,173.859H72.03z" />
        <path d="M371.166,182.392c-17.484-24.452-14.891-74.438,17.26-79.914c-35.538-30.672-81.8-49.272-132.421-49.272   c-71.894,0-135.006,37.432-171.017,93.857h74.23v26.795h-29.919l69.269,193.887l48.59-129.884l-22.878-64.004h-34.607v-26.795   h124.225v26.795h-32.358l69.855,195.573l35.401-94.572C393.073,249.366,389.404,207.967,371.166,182.392z" />
        <path d="M444.513,181.277c-0.08,0.77-0.16,1.549-0.273,2.304c-4.905,32.92-35.394,105.127-35.394,105.127   l-44.143,117.996l-9.849,26.346c62.004-34.686,103.939-100.946,103.939-177.054C458.794,229.594,453.696,204.404,444.513,181.277z" />
        <path d="M211.861,404.962l-16.665,44.537c19.202,6.036,39.616,9.287,60.808,9.287c23.16,0,45.388-3.925,66.122-11.086   l-61.675-172.654L211.861,404.962z" />
      </g>
    </svg>
  );
}

function NextJsIcon(props: any) {
  return (
    <svg
      {...props}
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M23.749 30.005c-0.119 0.063-0.109 0.083 0.005 0.025 0.037-0.015 0.068-0.036 0.095-0.061 0-0.021 0-0.021-0.1 0.036zM23.989 29.875c-0.057 0.047-0.057 0.047 0.011 0.016 0.036-0.021 0.068-0.041 0.068-0.047 0-0.027-0.016-0.021-0.079 0.031zM24.145 29.781c-0.057 0.047-0.057 0.047 0.011 0.016 0.037-0.021 0.068-0.043 0.068-0.048 0-0.025-0.016-0.020-0.079 0.032zM24.303 29.688c-0.057 0.047-0.057 0.047 0.009 0.015 0.037-0.020 0.068-0.041 0.068-0.047 0-0.025-0.016-0.020-0.077 0.032zM24.516 29.547c-0.109 0.073-0.147 0.12-0.047 0.068 0.067-0.041 0.181-0.131 0.161-0.131-0.043 0.016-0.079 0.043-0.115 0.063zM14.953 0.011c-0.073 0.005-0.292 0.025-0.484 0.041-4.548 0.412-8.803 2.86-11.5 6.631-1.491 2.067-2.459 4.468-2.824 6.989-0.129 0.88-0.145 1.14-0.145 2.333 0 1.192 0.016 1.448 0.145 2.328 0.871 6.011 5.147 11.057 10.943 12.927 1.043 0.333 2.136 0.563 3.381 0.704 0.484 0.052 2.577 0.052 3.061 0 2.152-0.24 3.969-0.771 5.767-1.688 0.276-0.14 0.328-0.177 0.291-0.208-0.88-1.161-1.744-2.323-2.609-3.495l-2.557-3.453-3.203-4.745c-1.068-1.588-2.14-3.172-3.229-4.744-0.011 0-0.025 2.109-0.031 4.681-0.011 4.505-0.011 4.688-0.068 4.792-0.057 0.125-0.151 0.229-0.276 0.287-0.099 0.047-0.188 0.057-0.661 0.057h-0.541l-0.141-0.088c-0.088-0.057-0.161-0.136-0.208-0.229l-0.068-0.141 0.005-6.271 0.011-6.271 0.099-0.125c0.063-0.077 0.141-0.14 0.229-0.187 0.131-0.063 0.183-0.073 0.724-0.073 0.635 0 0.74 0.025 0.907 0.208 1.296 1.932 2.588 3.869 3.859 5.812 2.079 3.152 4.917 7.453 6.312 9.563l2.537 3.839 0.125-0.083c1.219-0.813 2.328-1.781 3.285-2.885 2.016-2.308 3.324-5.147 3.767-8.177 0.129-0.88 0.145-1.141 0.145-2.333 0-1.193-0.016-1.448-0.145-2.328-0.871-6.011-5.147-11.057-10.943-12.928-1.084-0.343-2.199-0.577-3.328-0.697-0.303-0.031-2.371-0.068-2.631-0.041zM21.5 9.688c0.151 0.072 0.265 0.208 0.317 0.364 0.027 0.084 0.032 1.823 0.027 5.74l-0.011 5.624-0.989-1.52-0.995-1.521v-4.083c0-2.647 0.011-4.131 0.025-4.204 0.047-0.167 0.161-0.307 0.313-0.395 0.124-0.063 0.172-0.068 0.667-0.068 0.463 0 0.541 0.005 0.645 0.063z" />
    </svg>
  );
}

const navItems = [
  { key: "overview", label: "Site Overview", icon: LayoutDashboard },
  { key: "domain", label: "Domain", icon: Globe },
  { key: "wordpress", label: "WordPress", icon: WordPressIcon },
  { key: "backup", label: "Site Backup", icon: HistoryIcon },
  { key: "monitoring", label: "Site Monitoring", icon: Activity },
  { key: "settings", label: "Site Settings", icon: Settings },
];

export default function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const { sites, isLoading, deleteSite } = useSites();
  const [activeTab, setActiveTab] = useState("overview");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [confirmUrlInput, setConfirmUrlInput] = useState("");
  const [isDomainDialogOpen, setIsDomainDialogOpen] = useState(false);
  const [editingDomain, setEditingDomain] = useState({ type: "", value: "" });
  const router = useRouter();

  const resolvedParams = use(params);
  const siteId = parseInt(resolvedParams.id, 10);
  const site = sites.find((s) => s.id === siteId);

  if (isLoading) {
    return (
      <div className="space-y-4 p-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!site) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
        <h2 className="text-2xl font-bold">Site not found</h2>
        <p className="text-muted-foreground">The site you are looking for does not exist.</p>
        <Link href="/sites">
          <Button>Return to Sites</Button>
        </Link>
      </div>
    );
  }

  const metrics = (site.settings as Record<string, Record<string, string>> | undefined)?.metrics;
  const cpuRaw = metrics?.cpu_usage ?? "12%";
  const memRaw = metrics?.memory_usage ?? "256MB";
  const diskRaw = metrics?.disk_usage ?? "1.2GB";
  const cpuVal = parseFloat(cpuRaw);
  const autoBackup = (site.settings as Record<string, boolean> | undefined)?.auto_backup;
  const sslEnabled = (site.settings as Record<string, boolean> | undefined)?.ssl_enabled;

  const statusColor =
    site.status === "production"
      ? "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30"
      : site.status === "staging"
        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30"
        : "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-500/30";

  const handleDelete = () => {
    if (confirmUrlInput === site.url) {
      deleteSite(site.id);
      setIsDeleteDialogOpen(false);
      router.push("/sites");
    }
  };

  return (
    <div className="min-h-screen">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Link href="/sites">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
            <Globe className="h-4 w-4 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight">{site.domain || site.title}</h1>
              <a href={site.url} target="_blank" rel="noreferrer">
                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground hover:text-foreground">
                  Visit Site <ExternalLink className="h-3 w-3" />
                </Button>
              </a>
              <Badge variant="outline" className={cn("text-xs capitalize", statusColor)}>
                {site.status || "Unknown"}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{site.url}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-4">
            <RefreshCw className="h-4 w-4" />
            Sync Content
          </Button>
        </div>
      </div>

      {/* Two-column Layout: Sidebar + Content */}
      <div className="flex gap-6">
        {/* Left Nav */}
        <aside className="w-64 shrink-0 space-y-6">
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
                    activeTab === item.key
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                  {activeTab === item.key && (
                    <ChevronRight className="h-3 w-3 ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-5 p-4 rounded-xl border border-border bg-muted/20">
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Source Control</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                  <GitBranch className="h-3.5 w-3.5 text-primary" />
                  <span className="truncate">{site.github_branch || "main"}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="truncate" title={site.github_repository}>{site.github_repository || "No repository"}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border/50">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Runtime Environment</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-foreground bg-background/50 p-1.5 rounded border border-border/40">
                  <Zap className="h-3.5 w-3.5 text-yellow-500" />
                  <span>{site.wp_version || "6.4"}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-foreground bg-background/50 p-1.5 rounded border border-border/40">
                  <Cpu className="h-3.5 w-3.5 text-blue-500" />
                  <span>{site.php_version || "8.1"}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border/50">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Deployment Information</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Added: {site.created_at ? format(new Date(site.created_at), "MMM d, yyyy") : "N/A"}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Fingerprint className="h-3.5 w-3.5" />
                  <span className="truncate font-mono">ID: #{site.id}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-6 pb-20">
          {/* === SITE OVERVIEW === */}
          {activeTab === "overview" && (
            <>
              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10">
                        <Cpu className="h-4 w-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">CPU Usage</p>
                        <p className="text-base font-bold">{cpuRaw}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10">
                        <MemoryStick className="h-4 w-4 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Memory</p>
                        <p className="text-base font-bold">{memRaw}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-orange-500/10">
                        <HardDrive className="h-4 w-4 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Disk</p>
                        <p className="text-base font-bold">{diskRaw}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <Shield className="h-4 w-4 text-green-500" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">SSL</p>
                        <p className="text-base font-bold">{sslEnabled ? "Active" : "Inactive"}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Resource Usage */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Resources Usage</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>CPU</span><span>{cpuRaw}</span>
                      </div>
                      <Progress value={cpuVal} className="h-1.5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Memory</span><span>{memRaw}</span>
                      </div>
                      <Progress value={20} className="h-1.5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Disk</span><span>{diskRaw}</span>
                      </div>
                      <Progress value={35} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>

                {/* Backup Quick Look */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Backup Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-xs text-muted-foreground">Auto Backup</span>
                      {autoBackup ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-xs text-muted-foreground">Backup Status</span>
                      <Badge variant="outline" className="text-[10px]">
                        {autoBackup ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="w-full text-xs h-8" onClick={() => setActiveTab("backup")}>
                      Manage Backups
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Visits Chart */}
              <VisitsChart />
            </>
          )}

          {/* === DOMAIN TAB === */}
          {activeTab === "domain" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Domain Management</CardTitle>
                <CardDescription>Manage your WordPress and Next.js domains</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="p-4 rounded-lg border border-border bg-muted/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-blue-500/10">
                        <WordPressIcon className="h-4 w-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">WordPress Domain</p>
                        <p className="text-xs text-muted-foreground">Main WordPress installation domain</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-background p-2 rounded border border-border">
                      <span className="text-sm font-mono">{site.domain}</span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-xs"
                        onClick={() => {
                          setEditingDomain({ type: "WordPress", value: site.domain });
                          setIsDomainDialogOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-muted/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-foreground/10">
                        <NextJsIcon className="h-4 w-4 text-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Next.js Frontend Domain</p>
                        <p className="text-xs text-muted-foreground">Main Next.js frontend application domain</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-background p-2 rounded border border-border">
                      <span className="text-sm font-mono">{site.nextjs_url?.replace(/^https?:\/\//, "") || "frontend.frontis.cloud"}</span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-xs"
                        onClick={() => {
                          setEditingDomain({ 
                            type: "Next.js Frontend", 
                            value: site.nextjs_url?.replace(/^https?:\/\//, "") || "frontend.frontis.cloud" 
                          });
                          setIsDomainDialogOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* === WORDPRESS TAB === */}
          {activeTab === "wordpress" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">WordPress Configuration</CardTitle>
                <CardDescription>Edit your wp-config.php and other settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">wp-config.php</Label>
                    <Badge variant="outline" className="text-[10px] bg-green-500/10 text-green-500 border-green-500/20">Writable</Badge>
                  </div>
                  <Textarea
                    className="min-h-[300px] font-mono text-xs bg-muted/30 border-border"
                    defaultValue={`<?php
/**
 * The base configuration for WordPress
 */

// ** Database settings ** //
define( 'DB_NAME', 'wp_frontis_db' );
define( 'DB_USER', 'frontis_user' );
define( 'DB_PASSWORD', '****************' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );

// ** Authentication unique keys and salts ** //
define( 'AUTH_KEY',         '${Math.random().toString(36).substring(7)}' );
define( 'SECURE_AUTH_KEY',  '${Math.random().toString(36).substring(7)}' );
define( 'LOGGED_IN_KEY',    '${Math.random().toString(36).substring(7)}' );
define( 'NONCE_KEY',        '${Math.random().toString(36).substring(7)}' );

$table_prefix = 'wp_';
define( 'WP_DEBUG', false );

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}
require_once ABSPATH . 'wp-settings.php';`}
                  />
                  <div className="flex justify-end">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                      <RefreshCw className="h-4 w-4" /> Save Configuration
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* === BACKUP TAB === */}
          {activeTab === "backup" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Site Backups</CardTitle>
                <CardDescription>Configure automated and manual site backups</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-5 rounded-xl border border-border bg-muted/10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold">Automated Daily Backups</p>
                      <p className="text-xs text-muted-foreground">Backup your database and files every 24 hours</p>
                    </div>
                    <Switch defaultChecked={!!autoBackup} />
                  </div>

                  <div className="pt-4 border-t border-border/50 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Recent Backups</p>
                    <div className="space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                          <div className="flex items-center gap-3">
                            <Database className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-bold">Manual Backup #{i + 204}</p>
                              <p className="text-[10px] text-muted-foreground">Created on May {5 - i}, 2026</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="h-8 text-[10px]">Restore</Button>
                            <Button variant="ghost" size="sm" className="h-8 text-[10px] text-red-500 hover:text-red-600">Delete</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* === MONITORING TAB === */}
          {activeTab === "monitoring" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-primary" />
                    Site Monitoring & Statistics
                  </CardTitle>
                  <CardDescription>Real-time performance metrics (Time Zone: UTC)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-muted/10 border border-border space-y-2">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Uptime</p>
                      <p className="text-2xl font-bold text-green-500">99.98%</p>
                      <p className="text-[10px] text-muted-foreground">Last checked: 2 mins ago</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/10 border border-border space-y-2">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Response Time</p>
                      <p className="text-2xl font-bold text-blue-500">245ms</p>
                      <p className="text-[10px] text-muted-foreground">Average over 24h</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/10 border border-border space-y-2">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Requests / Min</p>
                      <p className="text-2xl font-bold text-purple-500">84</p>
                      <p className="text-[10px] text-muted-foreground">Peak: 120 RPM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-orange-500" />
                    Page Speed Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-6 rounded-xl border border-border bg-muted/5 flex flex-col md:flex-row items-center gap-8">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-[6px] border-muted/20" />
                      <div className="absolute inset-0 rounded-full border-[6px] border-green-500 border-t-transparent -rotate-45" />
                      <span className="text-3xl font-black text-green-500">92</span>
                    </div>
                    <div className="flex-1 space-y-4 w-full text-center md:text-left">
                      <div>
                        <p className="text-lg font-bold">Optimization Score: Excellent</p>
                        <p className="text-sm text-muted-foreground">Your site is performing better than 88% of WordPress sites on this server.</p>
                      </div>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">LCP</p>
                          <p className="text-sm font-bold">1.2s</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">FID</p>
                          <p className="text-sm font-bold">24ms</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground">CLS</p>
                          <p className="text-sm font-bold">0.01</p>
                        </div>
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2">
                        <Activity className="h-4 w-4" /> Analyze Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* === SETTINGS TAB === */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GitBranch className="h-5 w-5" />
                    Git & Source Control
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs">Repository</Label>
                      <Input defaultValue={site.github_repository || ""} placeholder="org/repo" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Branch</Label>
                      <Input defaultValue={site.github_branch || "main"} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Deployment Token (Optional)</Label>
                    <Input type="password" value="************************" readOnly />
                  </div>
                  <div className="flex justify-end">
                    <Button variant="outline" size="sm">Update Git Settings</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Cloud className="h-5 w-5 text-blue-500" />
                    Coolify Integration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs">App UUID</Label>
                    <Input defaultValue={site.coolify_app_uuid || ""} placeholder="cl...-uuid" />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/10">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs font-medium">Syncing with Coolify Hub</span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">Verify</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Code className="h-5 w-5 text-purple-500" />
                    REST & Sync API
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs">Sync Token</Label>
                    <div className="flex gap-2">
                      <Input value={site.sync_token || "st_generate_new_token_..."} readOnly />
                      <Button variant="outline">Copy</Button>
                    </div>
                    <p className="text-[10px] text-muted-foreground">Use this token to authenticate requests from your WordPress plugin.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-red-500/20 bg-red-500/5">
                <CardHeader>
                  <CardTitle className="text-lg text-red-600 flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Permanently delete this site and all its data</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="destructive" onClick={() => setIsDeleteDialogOpen(true)} className="px-4 h-9">
                    Delete Site
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-red-600 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. To confirm, please type the site URL:
              <div className="mt-2 p-2 bg-muted rounded font-mono text-xs select-all">
                {site.url}
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="url-confirm" className="text-xs">Site URL</Label>
              <Input
                id="url-confirm"
                value={confirmUrlInput}
                onChange={(e) => setConfirmUrlInput(e.target.value)}
                placeholder="Type the URL here"
                className="focus-visible:ring-red-500"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={confirmUrlInput !== site.url}
            >
              I understand, delete this site
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Domain Dialog */}
      <Dialog open={isDomainDialogOpen} onOpenChange={setIsDomainDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Update {editingDomain.type} Domain</DialogTitle>
            <DialogDescription>
              Enter the new domain name for this site. Make sure your DNS settings are correctly configured.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="domain">Domain Name</Label>
              <Input
                id="domain"
                value={editingDomain.value}
                onChange={(e) => setEditingDomain({ ...editingDomain, value: e.target.value })}
                placeholder="example.com"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDomainDialogOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsDomainDialogOpen(false)}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
