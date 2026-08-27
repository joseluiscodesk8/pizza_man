"use client";

import {
  useCallback,
  useEffect,
  useRef
} from "react";

import styles from "@/styles/index.module.scss";

import type { MenuType } from "@/features/menu";

interface MenuTypeNavProps {
  menuTypes: MenuType[];
  selectedTypeId: string;
  onSelect: (typeId: string) => void;
}

// Cuántas veces se duplica la fila para que el
// swipe nunca se detenga (el drag siempre tiene
// contenido de sobra a ambos lados).
const COPY_COUNT = 5;

// Copia que se muestra "estable". Las demás son
// respaldo invisible para el scroll infinito.
const CENTER_COPY = Math.floor(COPY_COUNT / 2);

export function MenuTypeNav({
  menuTypes,
  selectedTypeId,
  onSelect
}: MenuTypeNavProps) {
  const containerRef = useRef<HTMLDivElement | null>(
    null
  );
  const dragRef = useRef<{
    x: number;
    start: number;
  } | null>(null);
  const draggedRef = useRef(false);
  const rafRef = useRef(0);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      let nextIndex = index;

      if (e.key === "ArrowRight") {
        nextIndex = (index + 1) % menuTypes.length;
      } else if (e.key === "ArrowLeft") {
        nextIndex =
          (index - 1 + menuTypes.length) %
          menuTypes.length;
      } else if (e.key === "Home") {
        nextIndex = 0;
      } else if (e.key === "End") {
        nextIndex = menuTypes.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      onSelect(menuTypes[nextIndex].id);

      const nextTab = e.currentTarget.parentElement
        ?.children[nextIndex] as HTMLElement | undefined;
      nextTab?.focus();
    },
    [menuTypes, onSelect]
  );

  // Re-centra el scroll en la copia central para que
  // el swipe parezca interminable en ambas direcciones.
  const snap = useCallback(() => {
    const el = containerRef.current;
    if (!el) {
      return;
    }

    const slice = el.scrollWidth / COPY_COUNT;
    const { scrollLeft } = el;

    if (scrollLeft < CENTER_COPY * slice - slice / 2) {
      el.scrollLeft = scrollLeft + slice;
    } else if (
      scrollLeft >
      CENTER_COPY * slice + slice / 2
    ) {
      el.scrollLeft = scrollLeft - slice;
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current) {
      return;
    }

    rafRef.current = window.requestAnimationFrame(
      () => {
        rafRef.current = 0;
        snap();
      }
    );
  }, [snap]);

  // Ubica el scroll en la copia central al cargar y
  // al redimensionar la ventana (para no salirnos del
  // rango infinito).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) {
      return;
    }

    const center = () => {
      const slice = el.scrollWidth / COPY_COUNT;
      el.scrollLeft = CENTER_COPY * slice;
    };

    center();

    window.addEventListener("resize", center);
    return () =>
      window.removeEventListener("resize", center);
  }, [menuTypes.length]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse") {
        return;
      }

      const el = containerRef.current;
      if (!el) {
        return;
      }

      dragRef.current = {
        x: e.clientX,
        start: el.scrollLeft
      };
      draggedRef.current = false;

      el.classList.add(styles.dragging);
      el.setPointerCapture(e.pointerId);
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      const el = containerRef.current;

      if (!drag || !el) {
        return;
      }

      const dx = e.clientX - drag.x;

      if (Math.abs(dx) > 5) {
        draggedRef.current = true;
      }

      el.scrollLeft = drag.start - dx;
    },
    []
  );

  const handlePointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = containerRef.current;

      dragRef.current = null;
      el?.classList.remove(styles.dragging);

      if (el?.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
      }
    },
    []
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (draggedRef.current) {
        draggedRef.current = false;
        return;
      }

      const target = e.target as Element;
      const tab = target.closest?.("[data-type-id]");
      const typeId = tab?.getAttribute("data-type-id");

      if (typeId) {
        onSelect(typeId);
      }
    },
    [onSelect]
  );

  if (menuTypes.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={styles.typeNav}
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={handleClick}
    >
      <div className={styles.typeNavTrack}>
        {Array.from({ length: COPY_COUNT }, (_, i) =>
          i === CENTER_COPY ? (
            <nav
              key="real"
              role="tablist"
              aria-label="Tipos de menú"
              className={styles.typeNavCopy}
            >
              {menuTypes.map((menuType, index) => {
                const isSelected =
                  menuType.id === selectedTypeId;

                return (
                  <button
                    key={menuType.id}
                    type="button"
                    role="tab"
                    id={`tab-type-${menuType.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-type-${menuType.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    data-type-id={menuType.id}
                    onKeyDown={(e) =>
                      handleKeyDown(e, index)
                    }
                    className={
                      isSelected
                        ? `${styles.typeTab} ${styles.typeTabActive}`
                        : styles.typeTab
                    }
                  >
                    {menuType.name}
                  </button>
                );
              })}
            </nav>
          ) : (
            <div
              key={`copy-${i}`}
              aria-hidden="true"
              className={styles.typeNavCopy}
            >
              {menuTypes.map((menuType) => {
                const isSelected =
                  menuType.id === selectedTypeId;

                return (
                  <button
                    key={`copy-${i}-${menuType.id}`}
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    data-type-id={menuType.id}
                    onMouseDown={(e) => e.preventDefault()}
                    className={
                      isSelected
                        ? `${styles.typeTab} ${styles.typeTabActive}`
                        : styles.typeTab
                    }
                  >
                    {menuType.name}
                  </button>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
}