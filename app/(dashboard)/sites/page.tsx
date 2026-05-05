"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  MoreHorizontal,
  Plus,
  Trash2,
  AlertTriangle,
  Search,
  ExternalLink,
  ShieldCheck,
  History as HistoryIcon,
  Settings,
  ChevronDown,
  Calendar,
  User,
  Zap,
  RefreshCw,
  Lock,
  Server,
  Cloud,
  ChevronRight,
  List,
  LayoutGrid,
  Globe,
  Database
} from "lucide-react";
import Link from "next/link";
import { useSites } from "@/hooks/use-sites";
import { cn } from "@/lib/utils";

// Custom Icons to match the screenshot
function WordPressSmallIcon(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

function PHPIcon(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export default function SitesPage() {
  const { sites, isLoading, deleteSite } = useSites();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");
  const [siteToDelete, setSiteToDelete] = useState<any>(null);
  const [confirmUrl, setConfirmUrl] = useState("");

  const filteredSites = sites.filter(site =>
    site.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    site.domain?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteConfirm = () => {
    if (siteToDelete && confirmUrl === siteToDelete.url) {
      deleteSite(siteToDelete.id);
      setSiteToDelete(null);
      setConfirmUrl("");
    }
  };

  const urlMatches = siteToDelete && confirmUrl === siteToDelete.url;

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto px-4 py-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Site Management</h1>
          <p className="text-sm text-muted-foreground">Manage and monitor all your SaaS properties</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-white/5 bg-[#111] p-1 h-10">
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="sm"
              className={cn("h-8 px-3 gap-2 text-xs font-bold transition-all", viewMode === "list" ? "bg-white/10 text-white" : "text-muted-foreground")}
              onClick={() => setViewMode("list")}
            >
              <List className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="sm"
              className={cn("h-8 px-3 gap-2 text-xs font-bold transition-all", viewMode === "grid" ? "bg-white/10 text-white" : "text-muted-foreground")}
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Link href="/sites/add">
            <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-10">
              <Plus className="h-4 w-4" /> Add New Site
            </Button>
          </Link>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 ">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search sites by name or domain..."
            className="pl-10 bg-[#0A0A0A] border-white/5 h-10 text-sm focus-visible:ring-primary/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-[#0A0A0A] border-white/5 text-xs font-bold px-4 h-10">
            All Status <ChevronDown className="ml-2 h-3 w-3 opacity-50" />
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-3">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-[120px] w-full rounded-xl bg-white/5" />
          ))
        ) : filteredSites.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-white/10 rounded-xl bg-white/5">
            <p className="text-muted-foreground">No sites found.</p>
          </div>
        ) : viewMode === "grid" ? (
          filteredSites.map((site) => (
            <div key={site.id} className="group relative bg-[#121212] border border-white/5 hover:border-white/10 transition-all rounded-xl p-4 flex items-center gap-6 shadow-sm overflow-hidden">
              {/* Left: Thumbnail */}
              <div className="w-[180px] h-[100px] bg-[#1A1A1A] rounded-lg overflow-hidden flex-shrink-0 border border-white/5">
                {site.image_url ? (
                  <img src={site.image_url} alt={site.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Zap className="h-8 w-8 text-white/5" />
                  </div>
                )}
              </div>

              {/* Middle: Details */}
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className={cn("w-2 h-2 rounded-full", site.status === "production" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" : "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]")} />
                  <Link href={`/sites/${site.id}`} className="text-lg font-bold text-white hover:text-primary transition-colors truncate">
                    {site.title}
                  </Link>
                  <Badge variant="outline" className={cn(
                    "text-[10px] px-2 py-0 h-5 font-bold border-none uppercase tracking-wider",
                    site.status === "production" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                  )}>
                    {site.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mb-3">
                  <span className="truncate max-w-[250px]">{site.url}</span>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5">
                    <WordPressSmallIcon className="h-3 w-3 opacity-50" />
                    <span className="text-[10px]">6.9.4</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5">
                    <PHPIcon className="h-3 w-3 opacity-50" />
                    <span className="text-[10px]">8.3</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-[11px] text-muted-foreground/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    <span>{site.created_at ? (() => {
                      const d = new Date(site.created_at);
                      const day = d.getDate();
                      const suffix = (day > 3 && day < 21) ? 'th' : ['th', 'st', 'nd', 'rd', 'th', 'th', 'th', 'th', 'th', 'th'][day % 10];
                      return `${day}${suffix} ${d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}`;
                    })() : "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="h-3 w-3" />
                    <span>Boomdevs LLC</span>
                  </div>
                </div>
              </div>

              {/* Right: Actions and Status Badges */}
              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="h-7 bg-[#1A1A1A] border-white/5 text-[10px] font-bold text-orange-500 hover:text-orange-400 hover:bg-orange-500/5 px-2.5">
                    <RefreshCw className="h-3 w-3 mr-1.5" /> 1 Updates
                  </Button>
                  <Button variant="outline" className="h-7 bg-[#1A1A1A] border-white/5 text-[10px] font-bold text-muted-foreground px-2.5">
                    <HistoryIcon className="h-3 w-3 mr-1.5" /> Backup Inactive
                  </Button>
                  <Button variant="outline" className="h-7 bg-[#1A1A1A] border-white/5 text-[10px] font-bold text-muted-foreground px-2.5">
                    <Server className="h-3 w-3 mr-1.5" /> Boomdevs Dev
                  </Button>
                  <Button disabled variant="outline" className="h-7 bg-[#0A0A0A] border-white/5 text-[10px] font-bold text-muted-foreground/30 px-2.5">
                    <Zap className="h-3 w-3 mr-1.5" /> Cache
                  </Button>
                  <Button variant="outline" className="h-7 bg-[#1A1A1A] border-white/5 text-[10px] font-bold text-muted-foreground px-2.5">
                    <Lock className="h-3 w-3 mr-1.5 text-green-500" /> HTTPS
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-green-500/5 border border-green-500/10">
                    <ShieldCheck className="h-3 w-3 text-green-500" />
                    <span className="text-[10px] font-bold text-green-500/80 uppercase tracking-tight">No Vulnerabilities</span>
                  </div>

                  <div className="flex items-center">
                    <Button variant="outline" className="h-8 bg-[#1A1A1A] border-white/5 border-r-0 rounded-r-none text-[11px] font-bold text-white hover:bg-white/5 px-4 transition-all">
                      Magic Login
                    </Button>
                    <Button variant="outline" className="h-8 w-8 bg-[#1A1A1A] border-white/5 rounded-l-none text-white hover:bg-white/5 p-0 border-l-0">
                      <ChevronDown className="h-3 w-3 opacity-50" />
                    </Button>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="h-8 bg-[#1A1A1A] border-white/5 text-[11px] font-bold text-white hover:bg-white/5 px-4 gap-1.5">
                        More <MoreHorizontal className="h-3.5 w-3.5 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-[#111] border-[#222] text-white">
                      <Link href={`/sites/${site.id}`}>
                        <DropdownMenuItem className="cursor-pointer gap-2 hover:bg-white/10">
                          <Settings className="h-3.5 w-3.5" /> Manage Site
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem className="cursor-pointer gap-2 hover:bg-white/10 text-red-500 focus:text-red-500" onClick={() => setSiteToDelete(site)}>
                        <Trash2 className="h-3.5 w-3.5" /> Delete Site
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-white/5 bg-[#111111]/50 overflow-hidden">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="text-xs uppercase font-bold tracking-wider text-muted-foreground py-4 pl-6">Site Name</TableHead>
                  <TableHead className="text-xs uppercase font-bold tracking-wider text-muted-foreground py-4">Wordpress Url</TableHead>
                  <TableHead className="text-xs uppercase font-bold tracking-wider text-muted-foreground py-4">Next js url</TableHead>
                  <TableHead className="text-xs uppercase font-bold tracking-wider text-muted-foreground py-4">Status</TableHead>
                  <TableHead className="text-xs uppercase font-bold tracking-wider text-muted-foreground py-4">Created</TableHead>
                  <TableHead className="text-right pr-6 text-xs uppercase font-bold tracking-wider text-muted-foreground py-4">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSites.map((site, index) => (
                  <TableRow key={site.id} className={cn("border-white/5 transition-colors hover:bg-white/5", index % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent")}>
                    <TableCell className="py-4 pl-6">
                      <div className="flex flex-col gap-1">
                        <Link href={`/sites/${site.id}`} className="flex items-center gap-2 font-bold text-white hover:text-primary transition-colors">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                          {site.title}
                        </Link>
                        <div className="flex items-center gap-3 pl-3.5">
                          <Globe className="h-3.5 w-3.5 text-muted-foreground/60" />
                          <span className="text-[10px] font-bold text-muted-foreground">PHP</span>
                          <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground/60" />
                          <Database className="h-3.5 w-3.5 text-muted-foreground/60" />
                          <HistoryIcon className="h-3.5 w-3.5 text-muted-foreground/60" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                        <Globe className="h-3 w-3 text-muted-foreground/40" />
                        {site.url?.replace(/^https?:\/\//, "")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
                        <ExternalLink className="h-3 w-3 text-muted-foreground/40" />
                        {site.nextjs_url?.replace(/^https?:\/\//, "") || "Not Connected"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(
                        "text-[10px] px-2 py-0 h-5 font-bold border-none uppercase tracking-wider",
                        site.status === "production" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                      )}>
                        {site.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[11px] text-muted-foreground font-medium">
                      {site.created_at ? new Date(site.created_at).toLocaleDateString() : "N/A"}
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-white/5 rounded-full">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-[#111] border-[#222] text-white">
                          <Link href={`/sites/${site.id}`}>
                            <DropdownMenuItem className="cursor-pointer gap-2 hover:bg-white/10">
                              <Settings className="h-3.5 w-3.5" /> Manage Site
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem className="cursor-pointer gap-2 hover:bg-white/10">
                            <ExternalLink className="h-3.5 w-3.5" /> Visit Site
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-500 focus:text-red-500 cursor-pointer gap-2 hover:bg-white/10"
                            onClick={() => setSiteToDelete(site)}
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Delete Site
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!siteToDelete}
        onOpenChange={(open) => {
          if (!open) {
            setSiteToDelete(null);
            setConfirmUrl("");
          }
        }}
      >
        <DialogContent className="sm:max-w-[425px] bg-[#0A0A0A] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-red-500 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              To delete <span className="font-bold text-white">{siteToDelete?.title}</span>, please type the site URL:
              <div className="mt-2 p-2 bg-white/5 rounded font-mono text-[10px] text-white select-all border border-white/5">
                {siteToDelete?.url}
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="url-confirm" className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Verify Site URL</Label>
              <Input
                id="url-confirm"
                value={confirmUrl}
                onChange={(e) => setConfirmUrl(e.target.value)}
                placeholder="Type URL here"
                className={cn("bg-[#111] border-white/10 focus-visible:ring-red-500 h-11", urlMatches && "border-green-500 focus-visible:ring-green-500")}
                autoComplete="off"
                onPaste={(e) => e.preventDefault()}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/5"
              onClick={() => {
                setSiteToDelete(null);
                setConfirmUrl("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="bg-red-600 hover:bg-red-700 font-bold px-6"
              onClick={handleDeleteConfirm}
              disabled={!urlMatches}
            >
              Delete Site
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
