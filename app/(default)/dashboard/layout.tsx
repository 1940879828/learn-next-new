export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      {/* 这是默认布局下的子布局 */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
        <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
          Dashboard 子布局
        </h2>
        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
          这个子布局会嵌套在默认布局（侧边栏+导航栏）内部
        </p>
      </div>
      <div>{children}</div>
    </div>
  );
}

