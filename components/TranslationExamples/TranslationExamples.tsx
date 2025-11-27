"use client";

import { useIntlayer } from "next-intlayer";
import { useState } from "react";

/**
 * 插值函数：将模板字符串中的 {{variable}} 替换为实际值
 * @param template 包含 {{variable}} 的模板字符串
 * @param values 变量值的对象
 * @returns 替换后的字符串
 */
function interpolate(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{\{(\w+)}}/g, (_, key) => {
    return values[key]?.toString() ?? "";
  });
}

// 代码示例常量 - 使用字符串拼接避免 JSX 解析
const INTERPOLATION_CODE_EXAMPLE = [
  "// 插值函数",
  "function interpolate(template: string, values: Record<string, string | number>): string {",
  "  return template.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => {",
  '    return values[key]?.toString() ?? "";',
  "  });",
  "}",
  "",
  'import { useIntlayer } from "next-intlayer";',
  "",
  'const translations = useIntlayer("translations");',
  "",
  "// 简单插值",
  "const greeting = interpolate(",
  "  translations.translationExample.interpolation.greeting.value,",
  '  { name: "John" }',
  ");",
  '// 结果: "Hello, John!"',
  "",
  "// 多个变量",
  "const message = interpolate(",
  "  translations.translationExample.interpolation.welcomeMessage.value,",
  "  {",
  '    name: "John",',
  '    appName: "My App",',
  "    count: 5",
  "  }",
  ");",
  '// 结果: "Welcome to My App, John! You have 5 new messages."',
].join("\n");

// 将 JSX 部分拆分，避免被解析为实际代码
const RICH_TEXT_CODE_EXAMPLE = [
  "// 在 JSON 文件中使用 HTML 标签",
  "{",
  '  "highlightExample": "This is a text with <strong>important</strong> highlighted word."',
  "}",
  "",
  "// 在组件中使用",
  'const translations = useIntlayer("translations");',
  "const htmlContent = translations.translationExample.richText.highlightExample.value;",
  "",
  "// 渲染 HTML",
  "<p dangerouslySetInnerHTML={{ __html: 'htmlContent' }} />",
].join("\n");

/**
 * 翻译示例组件
 * 展示插值和富文本本地化
 */
export const TranslationExamples = () => {
  const translations = useIntlayer("translations");
  const [name, setName] = useState("John");
  const [count, setCount] = useState(5);

  // 插值示例
  const greeting = interpolate(
    translations.translationExample.interpolation.greeting.value,
    { name }
  );

  const welcomeMessage = interpolate(
    translations.translationExample.interpolation.welcomeMessage.value,
    {
      name,
      appName: "My App",
      count,
    }
  );

  // 富文本示例 - 使用 dangerouslySetInnerHTML（简单方式）
  const highlightExample =
    translations.translationExample.richText.highlightExample.value;
  const boldExample =
    translations.translationExample.richText.boldExample.value;
  const linkExample =
    translations.translationExample.richText.linkExample.value;

  return (
    <div className="space-y-8">
      {/* 插值示例 */}
      <section className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          {translations.translationExample.interpolation.title.value}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {translations.translationExample.interpolation.description.value}
        </p>

        {/* 交互式示例 */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              名称 (Name):
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="输入名称"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              消息数量 (Count):
            </label>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="输入数量"
            />
          </div>

          {/* 显示结果 */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-lg font-semibold mb-2">结果:</p>
            <p className="text-gray-800 dark:text-gray-200 mb-2">{greeting}</p>
            <p className="text-gray-800 dark:text-gray-200">{welcomeMessage}</p>
          </div>
        </div>

        {/* 代码示例 */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.translationExample.interpolation.codeExample.value}:
          </h4>
          <pre className="text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
            <code>{INTERPOLATION_CODE_EXAMPLE}</code>
          </pre>
        </div>
      </section>

      {/* 富文本示例 */}
      <section className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          {translations.translationExample.richText.title.value}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {translations.translationExample.richText.description.value}
        </p>

        <div className="space-y-4">
          {/* 高亮示例 */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              高亮示例:
            </p>
            <p
              className="text-gray-800 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: highlightExample }}
            />
          </div>

          {/* 粗体和斜体示例 */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              粗体和斜体示例:
            </p>
            <p
              className="text-gray-800 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: boldExample }}
            />
          </div>

          {/* 链接示例 */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              链接示例:
            </p>
            <p
              className="text-gray-800 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: linkExample }}
            />
          </div>
        </div>

        {/* 代码示例 */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.translationExample.richText.codeExample.value}:
          </h4>
          <pre className="text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
            <code>{RICH_TEXT_CODE_EXAMPLE}</code>
          </pre>
        </div>
      </section>
    </div>
  );
};
