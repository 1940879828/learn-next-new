# 集中式翻译管理

这个目录包含了所有语言的翻译文件，采用类似 next-i18n 的集中式管理方式。

## 文件结构

```
content/
├── en.json          # 英文翻译
├── fr.json          # 法文翻译
├── es.json          # 西班牙文翻译
├── translations.content.ts  # Intlayer 内容文件（自动转换 JSON）
└── README.md        # 本文件
```

## 添加新语言

### 步骤 1: 复制语言文件

复制 `en.json` 文件并重命名为新语言的代码（例如 `de.json` 表示德语）：

```bash
cp content/en.json content/de.json
```

### 步骤 2: 翻译内容

编辑新语言文件，将所有英文内容翻译为目标语言：

```json
{
  "common": {
    "welcome": "Willkommen",  // 翻译为德语
    "home": "Startseite",
    ...
  }
}
```

### 步骤 3: 更新配置

在 `intlayer.config.ts` 中添加新语言：

```typescript
import { Locales, type IntlayerConfig } from "intlayer";

const config: IntlayerConfig = {
  internationalization: {
    locales: [
      Locales.ENGLISH,
      Locales.FRENCH,
      Locales.SPANISH,
      Locales.GERMAN,  // 添加新语言
    ],
    defaultLocale: Locales.ENGLISH,
  },
};
```

### 步骤 4: 更新 translations.content.ts

在 `content/translations.content.ts` 中导入新语言文件：

```typescript
import deTranslations from "./de.json";

// 在 convertToIntlayerFormat 函数调用中添加
const mainContent = convertToIntlayerFormat(
  enTranslations,
  frTranslations,
  esTranslations,
  deTranslations  // 添加新语言
);
```

### 步骤 5: 重新构建

运行以下命令重新构建翻译：

```bash
npx intlayer build
```

## 使用翻译

### 在服务器组件中

```typescript
import { getIntlayer } from "intlayer";

export default async function Page({ params }) {
  const { locale } = await params;
  const translations = getIntlayer("translations", locale);
  
  return <h1>{translations.common.welcome}</h1>;
}
```

### 在客户端组件中

```typescript
"use client";
import { useIntlayer } from "next-intlayer";

export default function Component() {
  const translations = useIntlayer("translations");
  
  return <h1>{translations.common.welcome.value}</h1>;
}
```

### 在服务器组件（使用 hook）

```typescript
import { useIntlayer } from "next-intlayer/server";

export function Component() {
  const translations = useIntlayer("translations");
  
  return <h1>{translations.common.welcome.value}</h1>;
}
```

## 翻译键结构

翻译键采用嵌套结构，按功能模块组织：

- `common.*` - 通用翻译（欢迎、首页、关于等）
- `navigation.*` - 导航相关翻译
- `langSwitch.*` - 语言切换相关
- `routeNavigator.*` - 路由导航示例相关

## 注意事项

1. **保持结构一致**：所有语言文件必须保持相同的键结构
2. **使用英文作为基础**：`en.json` 作为主文件，其他语言文件应包含相同的键
3. **运行构建命令**：修改翻译文件后，记得运行 `npx intlayer build`
4. **类型安全**：Intlayer 会自动生成类型定义，确保翻译键的正确使用

## 优势

✅ **集中管理**：所有翻译在一个地方，易于维护  
✅ **易于添加语言**：只需复制一个文件并翻译  
✅ **类型安全**：TypeScript 类型检查  
✅ **结构清晰**：按功能模块组织翻译键  

