import { IntlayerClientProvider, type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider } from "next-intlayer/server";
import { getIntlayer } from "intlayer";
import { LangTest } from "@/components/LangTest/LangTest";
import { LocaleSwitcher } from "@/components/LocaleSwitcher/LocaleSwitcher";

const Page: NextPageIntlayer = async ({ params }) => {
  const { locale } = await params;
  const translations = getIntlayer("translations", locale);

  return (
    <IntlayerServerProvider locale={locale}>
      <IntlayerClientProvider locale={locale}>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{translations.common.welcome}</h2>
          <p className="text-gray-600 dark:text-gray-400">
            {translations.common.welcome} {translations.common.home}
          </p>
        </div>
        {locale}
        <LangTest></LangTest>
        <br />
        <LocaleSwitcher></LocaleSwitcher>
      </IntlayerClientProvider>
    </IntlayerServerProvider>
  );
};

export default Page;
