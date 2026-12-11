import { useTranslations } from "next-intl";
import PostList from "./components/PostList/PostList";

export default function Home() {
  const t = useTranslations("HomePage");
  return (
    <main>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <p>{t("content")}</p>
      <PostList limit={3} />
    </main>
  );
}
