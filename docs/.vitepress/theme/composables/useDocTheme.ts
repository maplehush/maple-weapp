import { onMounted, ref } from "vue";

export type DocSkinKey = "blue" | "orange" | "green" | "purple";
export interface DocSkinOption {
  key: DocSkinKey;
  label: string;
  hex: string;
  rgb: string;
}
export const DOC_SKINS: DocSkinOption[] = [
  { key: "blue", label: "极客蓝", hex: "#1677ff", rgb: "22, 119, 255" },
  { key: "orange", label: "炽枫橙", hex: "#fa541c", rgb: "250, 84, 28" },
  { key: "green", label: "森林绿", hex: "#10b981", rgb: "16, 185, 129" },
  { key: "purple", label: "暗夜紫", hex: "#7c3aed", rgb: "124, 58, 237" },
];
const STORAGE_KEY = "maple_docs_skin_v1";
const currentSkin = ref<DocSkinKey>("blue");
let initialized = false;
const isSkin = (key: unknown): key is DocSkinKey =>
  DOC_SKINS.some((skin) => skin.key === key);
function getActiveSkin(): DocSkinOption {
  return (
    DOC_SKINS.find((skin) => skin.key === currentSkin.value) ?? DOC_SKINS[0]
  );
}
function applySkinToDom() {
  if (typeof document === "undefined") return;
  const skin = getActiveSkin();
  const root = document.documentElement;
  root.style.setProperty("--m-doc-primary", skin.hex);
  root.style.setProperty('--m-primary-color', skin.hex);
  root.style.setProperty('--m-primary-hover', skin.key === 'blue' ? '#4096ff' : skin.hex);
  root.style.setProperty('--m-primary-active', skin.key === 'blue' ? '#0958d9' : skin.hex);
  root.style.setProperty('--m-primary-rgb', skin.rgb.replaceAll(',', ''));
  root.style.setProperty("--m-doc-primary-rgb", skin.rgb);
  root.style.setProperty('--vp-c-brand-1', skin.hex);
  root.style.setProperty('--vp-c-brand-2', skin.key === 'blue' ? '#4096ff' : skin.hex);
  root.style.setProperty('--vp-c-brand-3', skin.key === 'blue' ? '#0958d9' : skin.hex);
  root.style.setProperty("--vp-c-brand-soft", `rgba(${skin.rgb}, 0.1)`);
}
export function useDocTheme() {
  // Read storage after hydration; blocked storage must not prevent rendering.
  onMounted(() => {
    if (!initialized) {
      initialized = true;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (isSkin(saved)) currentSkin.value = saved;
      } catch {
        /* Storage can be unavailable in private or embedded contexts. */
      }
      applySkinToDom();
    }
  });
  function setSkin(key: DocSkinKey) {
    if (!isSkin(key)) return;
    currentSkin.value = key;
    applySkinToDom();
    try {
      window.localStorage.setItem(STORAGE_KEY, key);
    } catch {
      /* In-memory theme still works. */
    }
  }
  return {
    currentSkin,
    skins: DOC_SKINS,
    setSkin,
    resetSkin: () => setSkin("blue"),
    getActiveSkin,
  };
}
