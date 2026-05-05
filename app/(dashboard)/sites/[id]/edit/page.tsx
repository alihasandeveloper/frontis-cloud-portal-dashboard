"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSites } from "@/hooks/use-sites";
import {
  RefreshCw, BarChart2, Database, ShieldCheck,
  Settings, GitBranch, Link as LinkIcon, Folder, Server, Key, Check
} from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

import { use } from "react";

export default function EditSitePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { sites, isLoading, updateSite } = useSites();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolvedParams = use(params);
  const siteId = parseInt(resolvedParams.id, 10);
  const site = sites.find((s) => s.id === siteId);

  const [formData, setFormData] = useState({
    title: "",
    domain: "",
    url: "",
    nextjs_url: "",
    status: "",
    cloud_id: "",
    wp_version: "",
    php_version: "",
    github_repository: "",
    github_branch: "",
    coolify_app_uuid: "",
  });

  useEffect(() => {
    if (site) {
      // eslint-disable-next-line
      setFormData({
        title: site.title || "",
        domain: site.domain || "",
        url: site.url || "",
        nextjs_url: site.nextjs_url || "",
        status: site.status || "production",
        cloud_id: site.cloud_id ? site.cloud_id.toString() : "",
        wp_version: site.wp_version || "",
        php_version: site.php_version || "",
        github_repository: site.github_repository || "",
        github_branch: site.github_branch || "",
        coolify_app_uuid: site.coolify_app_uuid || "",
      });
    }
  }, [site]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      updateSite(siteId, {
        ...formData,
        cloud_id: formData.cloud_id ? parseInt(formData.cloud_id, 10) : undefined,
        is_active: formData.status === "production",
      });
      router.push("/sites");
    } catch (error) {
      console.error("Error updating site", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  if (!site) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
        <h2 className="text-2xl font-bold">Site not found</h2>
        <p className="text-muted-foreground">The site you are trying to edit does not exist.</p>
        <Link href="/sites">
          <Button>Return to Sites</Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-[1200px] mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center text-sm text-muted-foreground mb-1">
            <Link href="/sites" className="hover:text-primary transition-colors">Sites</Link>
            <span className="mx-2">&gt;</span>
            <span className="text-foreground">Edit</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Site</h1>
        </div>
        <Button type="button" className="bg-green-600 hover:bg-green-700 text-white dark:bg-green-600 dark:hover:bg-green-700">
          <RefreshCw className="mr-2 h-4 w-4" />
          Sync Content
        </Button>
      </div>

      {/* Core Identity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Core Identity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Title</Label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Domain</Label>
              <Input
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">WordPress Source URL</Label>
              <Input
                name="url"
                value={formData.url}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Next.js Site URL</Label>
              <Input
                name="nextjs_url"
                value={formData.nextjs_url}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Server / Cloud</Label>
              <Select value={formData.cloud_id} onValueChange={(v) => handleSelectChange("cloud_id", v)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select Server" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="101">Production Server-01</SelectItem>
                  <SelectItem value="102">Staging Server-01</SelectItem>
                  <SelectItem value="103">Backup Server</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Status</Label>
              <Select value={formData.status} onValueChange={(v) => handleSelectChange("status", v)}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="production">Production</SelectItem>
                  <SelectItem value="staging">Staging</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Environment Detail */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Environment Detail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">WordPress Version</Label>
              <Input
                name="wp_version"
                value={formData.wp_version}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">PHP Version</Label>
              <Input
                name="php_version"
                value={formData.php_version}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">GitHub Repo</Label>
              <Input
                name="github_repository"
                value={formData.github_repository}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Branch</Label>
              <Input
                name="github_branch"
                value={formData.github_branch}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Coolify ID</Label>
              <Input
                name="coolify_app_uuid"
                value={formData.coolify_app_uuid}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs Section */}
      <div className="mt-8">
        <Tabs defaultValue="github" className="w-full">
          <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 space-x-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <TabsTrigger value="performance" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-2 py-4 text-muted-foreground data-[state=active]:text-foreground">
              <BarChart2 className="w-4 h-4 mr-2" />
              Performance & Usage
            </TabsTrigger>
            <TabsTrigger value="backups" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-2 py-4 text-muted-foreground data-[state=active]:text-foreground">
              <Database className="w-4 h-4 mr-2" />
              Backups & Snapshots
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-2 py-4 text-muted-foreground data-[state=active]:text-foreground">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Security & Vulnerability
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-2 py-4 text-muted-foreground data-[state=active]:text-foreground">
              <Settings className="w-4 h-4 mr-2" />
              Settings & Cache
            </TabsTrigger>
            <TabsTrigger value="github" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-2 py-4 text-muted-foreground data-[state=active]:text-foreground">
              <GitBranch className="w-4 h-4 mr-2" />
              GitHub
            </TabsTrigger>
          </TabsList>

          <TabsContent value="github" className="mt-6 space-y-6">
            {/* Top Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-blue-950/20 border-blue-900/50 p-4 flex items-center space-x-4 shadow-sm">
                <div className="bg-blue-900/50 p-2 rounded-lg text-blue-400">
                  <LinkIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">GitHub Account</p>
                  <p className="text-foreground text-sm font-medium">EnamulHaq</p>
                </div>
              </Card>

              <Card className="bg-emerald-950/20 border-emerald-900/50 p-4 flex items-center space-x-4 shadow-sm">
                <div className="bg-emerald-900/50 p-2 rounded-lg text-emerald-400">
                  <Folder className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">Active Repository</p>
                  <p className="text-foreground text-sm font-medium">{formData.github_repository || "Not Set"}</p>
                </div>
              </Card>

              <Card className="bg-amber-950/20 border-amber-900/50 p-4 flex items-center space-x-4 shadow-sm">
                <div className="bg-amber-900/50 p-2 rounded-lg text-amber-500">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">Connected Cloud</p>
                  <p className="text-foreground text-sm font-medium">Active Instance</p>
                </div>
              </Card>

              <Card className="bg-rose-950/20 border-rose-900/50 p-4 flex items-center space-x-4 shadow-sm">
                <div className="bg-rose-900/50 p-2 rounded-lg text-rose-500">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">Sync Security</p>
                  <p className="text-foreground text-sm font-medium">Token Active</p>
                </div>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* WordPress Sync */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base text-foreground">WordPress Sync</CardTitle>
                  <Button type="button" variant="outline" size="sm">
                    Generate Token
                  </Button>
                </CardHeader>
                <CardContent className="space-y-6 pt-4 pb-8 flex flex-col items-center">
                  <div className="w-full max-w-sm space-y-2 text-center">
                    <Label className="block text-center text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Sync Security Token</Label>
                    <div className="bg-muted border border-border text-blue-500 dark:text-blue-400 text-xs font-mono p-3 rounded-md break-all">
                      1d1bb2a6db1df041ca98a1285816092e847f79aa3c2b9f7f905ed9bfb62a16ea
                    </div>
                  </div>
                  <div className="w-full max-w-sm space-y-2 text-center">
                    <Label className="block text-center text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Sync API Endpoint</Label>
                    <div className="bg-muted border border-border text-emerald-500 dark:text-emerald-400 text-xs font-mono p-3 rounded-md break-all inline-block">
                      http://127.0.0.1:8000/api/wp-next-sync
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Launch Hub */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base text-foreground">Launch Hub</CardTitle>
                  <Button type="button" variant="outline" size="sm">
                    Edit Repository
                  </Button>
                </CardHeader>
                <CardContent className="pt-10 pb-8 flex flex-col items-center justify-center space-y-4">
                  <div className="text-center space-y-1">
                    <Label className="block text-center text-[10px] text-blue-500 dark:text-blue-400 uppercase tracking-widest font-bold">Active Project</Label>
                    <div className="text-xl font-bold text-foreground tracking-wide">
                      {formData.github_repository || "boom-devs/final-boomdevs"}
                    </div>
                  </div>

                  <div className="flex items-center text-emerald-600 dark:text-emerald-400 text-xs font-bold tracking-widest uppercase">
                    <Check className="w-3 h-3 mr-1" />
                    Instance Active: <span className="ml-1 text-foreground">{formData.coolify_app_uuid ? formData.coolify_app_uuid.toUpperCase() : "IWT0VVKMI8LXZJKQJK4AMRN0"}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance">
            <div className="p-8 text-center text-muted-foreground border border-dashed border-border rounded-lg mt-6 bg-muted/20">
              Performance & Usage metrics will be displayed here.
            </div>
          </TabsContent>
          <TabsContent value="backups">
            <div className="p-8 text-center text-muted-foreground border border-dashed border-border rounded-lg mt-6 bg-muted/20">
              Backups & Snapshots will be displayed here.
            </div>
          </TabsContent>
          <TabsContent value="security">
            <div className="p-8 text-center text-muted-foreground border border-dashed border-border rounded-lg mt-6 bg-muted/20">
              Security & Vulnerability reports will be displayed here.
            </div>
          </TabsContent>
          <TabsContent value="settings">
            <div className="p-8 text-center text-muted-foreground border border-dashed border-border rounded-lg mt-6 bg-muted/20">
              Settings & Cache configurations will be displayed here.
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="flex items-center gap-4 pt-8">
        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </Button>
        <Link href="/sites">
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Link>
      </div>
    </form>
  );
}
