import { Logger } from "./logger";

const STORAGE_KEY = "url_shortener_data";

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return { urls: [], clicks: [] };
  try {
    return JSON.parse(data);
  } catch (e) {
    Logger.error("Failed to parse storage data", e);
    return { urls: [], clicks: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const Repo = {
  getAllUrls() {
    const data = loadData();
    return data.urls;
  },

  findByCode(code) {
    const data = loadData();
    return data.urls.find((u) => u.code === code);
  },

  addUrl(urlObj) {
    const data = loadData();
    data.urls.push(urlObj);
    saveData(data);
  },

  updateUrl(urlObj) {
    const data = loadData();
    const index = data.urls.findIndex((u) => u.code === urlObj.code);
    if (index !== -1) {
      data.urls[index] = urlObj;
      saveData(data);
    }
  },

  saveClick(click) {
    const data = loadData();
    if (!data.clicks) data.clicks = [];
    data.clicks.push(click);
    saveData(data);
  },

  getClicksByCode(code) {
    const data = loadData();
    return data.clicks.filter((c) => c.code === code);
  }
};
