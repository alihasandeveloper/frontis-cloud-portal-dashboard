"use client";

import { useState } from "react";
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
import { useSites } from "@/hooks/use-sites";
import Link from "next/link";

export default function AddSitePage() {
  const router = useRouter();
  const { addSite } = useSites();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    domain: "",
    url: "",
    nextjs_url: "",
    status: "production",
    cloud_id: "",
    wp_version: "",
    php_version: "",
    github_repository: "",
    github_branch: "",
    coolify_app_uuid: "",
  });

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

      addSite({
        ...formData,
        cloud_id: formData.cloud_id ? parseInt(formData.cloud_id, 10) : undefined,
        is_active: formData.status === "production",
        created_at: new Date().toISOString(),
      });

      router.push("/sites");
    } catch (error) {
      console.error("Error adding site", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-[1200px] mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center text-sm text-muted-foreground mb-1">
            <Link href="/sites" className="hover:text-primary transition-colors">Sites</Link>
            <span className="mx-2">&gt;</span>
            <span className="text-foreground">Add</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Site</h1>
        </div>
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
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Domain</Label>
              <Input
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                className="bg-background"
                required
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
                required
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

      <div className="flex items-center gap-4 pt-8">
        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Add Site"}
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
