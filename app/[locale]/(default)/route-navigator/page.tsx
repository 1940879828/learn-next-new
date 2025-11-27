import { IntlayerClientProvider, type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider } from "next-intlayer/server";
import { RouteNavigator } from "@/components/RouteNavigator/RouteNavigator";

const RouteNavigatorPage: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;
  return (
    <IntlayerServerProvider locale={locale}>
      <IntlayerClientProvider locale={locale}>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">路由切换示例</h2>
          <p className="text-gray-600 dark:text-gray-400">
            这个页面展示了如何使用 JavaScript 进行路由切换的各种方式。
          </p>
          <RouteNavigator />
        </div>
      </IntlayerClientProvider>
    </IntlayerServerProvider>
  );
};

export default RouteNavigatorPage;

