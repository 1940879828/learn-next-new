import { IntlayerClientProvider, type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider } from "next-intlayer/server";
import { getIntlayer } from "intlayer";
import { TranslationExamples } from "@/components/TranslationExamples/TranslationExamples";

const TranslationExamplePage: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;
  const translations = getIntlayer("translations", locale);

  return (
    <IntlayerServerProvider locale={locale}>
      <IntlayerClientProvider locale={locale}>
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {translations.translationExample.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {translations.translationExample.description}
            </p>
          </div>
          <TranslationExamples />
        </div>
      </IntlayerClientProvider>
    </IntlayerServerProvider>
  );
};

export default TranslationExamplePage;

