# Content-as-Data Generators

Typed product data → HTML string generators для SKU-вариантов без копипаста разметки.

**Источник:** Admera (DADMSITE-122, генераторы cream/lotion/instruction).

## Проблема

Промо-сайт фарма-бренда: десятки страниц с одинаковой структурой (состав, инструкция, о продукте), разные данные. Копировать HTML — не масштабируется.

## Решение

```ts
CompositionData → generateCompositionHtml() → HTML string
```

- TypeScript types для каждого блока данных
- Отдельные data-файлы per SKU (cream / lotion)
- Inline SVG markers через data-URI
- Live preview + generated code panel

## Запуск

```bash
npm install && npm run dev
```

## Senior-сигнал

Content-as-data, headless generation, zero runtime framework — масштабируется на N SKU.

## Структура

```
src/types.ts
src/data/compositions.ts
src/generators/composition.ts
```
