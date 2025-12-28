import fs from 'fs';
import path from 'path';

const configPath = path.join(process.cwd(), 'public', 'config.json');

const defaultConfig = {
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

if (!fs.existsSync(configPath)) {
  console.log('Config not found. Creating public/config.json with default values...');
  fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
} else {
  console.log('public/config.json already exists.');
}
