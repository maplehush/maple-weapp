import { inject, nextTick, onBeforeUnmount, ref, watch, type Ref } from "vue";
import { demoScreenKey, demoOverlayKey } from "../context";

/** Keep layers, scrolling and keyboard focus within this phone preview. */
export function useDemoOverlay(visible: Ref<boolean>, dismiss?: () => void) {
  const screen = inject(demoScreenKey);
  const overlayOpen = inject(demoOverlayKey);
  const panel = ref<HTMLElement>();
  let previous: HTMLElement | null = null;
  let alive = true;
  watch(visible, async (open) => {
    if (!open) return;
    previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (overlayOpen) overlayOpen.value = true;
    await nextTick();
    if (alive && visible.value) panel.value?.focus({ preventScroll: true });
  });
  function afterLeave() {
    if (visible.value) return;
    if (overlayOpen) overlayOpen.value = false;
    if (previous?.isConnected) previous.focus({ preventScroll: true });
    previous = null;
  }
  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.stopPropagation();
      event.preventDefault();
      dismiss?.();
      return;
    }
    if (event.key !== "Tab" || !panel.value) return;
    const buttons = [
      ...panel.value.querySelectorAll<HTMLElement>(
        'button:not(:disabled), [href], input:not(:disabled), [tabindex="0"]',
      ),
    ];
    const first = buttons[0],
      last = buttons.at(-1);
    if (!first || !last) {
      event.preventDefault();
      return;
    }
    if (
      event.shiftKey &&
      (document.activeElement === first ||
        document.activeElement === panel.value)
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last ||
        document.activeElement === panel.value)
    ) {
      event.preventDefault();
      first.focus();
    }
  }
  onBeforeUnmount(() => {
    alive = false;
    if (overlayOpen) overlayOpen.value = false;
  });
  return { screen, panel, afterLeave, onKeydown };
}
