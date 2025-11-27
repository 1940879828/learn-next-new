import { useIntlayer } from "next-intlayer/server";

export const LangTest = () => {
  const content = useIntlayer("translations");
  return (
    <div>
      <span>{content.langSwitch.title.value}</span>
      <br />
      <span>{typeof content.langSwitch.title.value}</span>
      <br />
      <span>{typeof content.langSwitch.title}</span>
    </div>
  );
};