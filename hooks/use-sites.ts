import { useState, useEffect } from "react";

export type Site = {
  id: number;
  cloud_id?: number;
  title: string;
  domain: string;
  url: string;
  status: string;
  is_active: boolean;
  wp_version?: string;
  php_version?: string;
  github_repository?: string;
  github_branch?: string;
  coolify_app_uuid?: string;
  image_url?: string;
  nextjs_url?: string;
  settings?: Record<string, unknown>;
  created_at?: string;
};

export function useSites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSites = async () => {
      try {
        const storedSites = localStorage.getItem("sites");
        if (storedSites) {
          setSites(JSON.parse(storedSites));
          setIsLoading(false);
          return;
        }

        const response = await fetch("/data.json");
        const data = await response.json();
        if (data.sites) {
          setSites(data.sites);
          localStorage.setItem("sites", JSON.stringify(data.sites));
        }
      } catch (error) {
        console.error("Failed to load sites", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSites();
  }, []);

  const addSite = (site: Omit<Site, "id">) => {
    const newSite = { ...site, id: Date.now() };
    const updatedSites = [...sites, newSite];
    setSites(updatedSites);
    localStorage.setItem("sites", JSON.stringify(updatedSites));
    return newSite;
  };

  const updateSite = (id: number, updatedData: Partial<Site>) => {
    const updatedSites = sites.map((site) =>
      site.id === id ? { ...site, ...updatedData } : site
    );
    setSites(updatedSites);
    localStorage.setItem("sites", JSON.stringify(updatedSites));
  };

  const deleteSite = (id: number) => {
    const updatedSites = sites.filter((site) => site.id !== id);
    setSites(updatedSites);
    localStorage.setItem("sites", JSON.stringify(updatedSites));
  };

  return { sites, isLoading, addSite, updateSite, deleteSite };
}
