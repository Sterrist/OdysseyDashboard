export interface ServiceItem {
  name: string;
  url?: string;
  internalUrl?: string;
  externalUrl?: string;
  icon?: string;
  logo?: string;
  description?: string;
}

export interface ServiceGroup {
  groupName: string;
  items: ServiceItem[];
}

export interface DashboardConfig {
  title: string;
  subtitle: string;
  services: ServiceGroup[];
}

export const defaultConfig: DashboardConfig = {
  "title": "Odyssey Dashboard",
  "subtitle": "Home",
  "services": [
    {
      "groupName": "// Git",
      "items": [
        {
          "name": "GitHub",
          "externalUrl": "https://github.com/Sterrist/OdysseyDashboard",
          "logo": "/icons/icon.jpg"
        }
      ]
    }
  ]
};