import PostForm from "../../components/PostForm/PostForm";
import { useTranslations } from "next-intl";

export default function NewPost() {
  const t = useTranslations("PostForm");
  return (
    <main style={{ padding: "32px 16px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>{t("newPost")}</h1>
      <PostForm />
    </main>
  );
}
