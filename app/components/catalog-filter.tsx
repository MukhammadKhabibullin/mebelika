"use client";

import { useMemo, useState } from "react";
import { kitchens } from "@/app/data/content";
import { KitchenCard } from "@/app/components/site";

const filters = {
  style: ["Все стили", "Современный", "Минимализм", "Japandi", "Неоклассика"],
  color: ["Все оттенки", "Бежевый", "Зелёный", "Дерево"],
  layout: ["Любая планировка", "Прямая", "Угловая", "П-образная", "С островом"],
};

export function CatalogFilter({ compact = false }: { compact?: boolean }) {
  const [style, setStyle] = useState(filters.style[0]);
  const [color, setColor] = useState(filters.color[0]);
  const [layout, setLayout] = useState(filters.layout[0]);
  const filtered = useMemo(() => kitchens.filter((kitchen) =>
    (style === filters.style[0] || kitchen.style === style)
    && (color === filters.color[0] || kitchen.color === color)
    && (layout === filters.layout[0] || kitchen.layout.includes(layout)),
  ), [style, color, layout]);

  return (
    <>
      <div className={`catalog-filters${compact ? " catalog-filters-compact" : ""}`} aria-label="Фильтры каталога">
        <label>Стиль<select value={style} onChange={(event) => setStyle(event.target.value)}>{filters.style.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label>Оттенок<select value={color} onChange={(event) => setColor(event.target.value)}>{filters.color.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label>Планировка<select value={layout} onChange={(event) => setLayout(event.target.value)}>{filters.layout.map((option) => <option key={option}>{option}</option>)}</select></label>
        <span className="filter-count">{filtered.length} концепции</span>
      </div>
      <div className="kitchen-grid">
        {filtered.map((kitchen, index) => <KitchenCard key={kitchen.slug} kitchen={kitchen} index={index} />)}
      </div>
      {filtered.length === 0 && <p className="empty-state">По этим параметрам концепций пока нет. Попробуйте изменить фильтры.</p>}
    </>
  );
}
