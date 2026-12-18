import { ID, Query, Permission, Role } from "appwrite";
import { tablesDB } from "@/lib/appwrite";

const DB = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
const TABLE = process.env.NEXT_PUBLIC_APPWRITE_TABLE_ID;

// Listar
export async function listPosts({
  category,
  status = "published",
  limit = 10,
} = {}) {
  const queries = [Query.orderDesc("$createdAt"), Query.limit(limit)];

  if (status) queries.push(Query.equal("status", status));

  if (category) {
    queries.push(Query.equal("category", category));
  } else {
    // lista geral: não inclui a página "Sobre"
    queries.push(Query.notEqual("category", "pagina"));
  }

  const res = await tablesDB.listRows({
    databaseId: DB,
    tableId: TABLE,
    queries,
  });
  return res.rows;
}

// Criar
export async function createPost({
  title,
  slug,
  excerpt,
  content,
  category,
  status = "draft",
  userId,
}) {
  return tablesDB.createRow({
    databaseId: DB,
    tableId: TABLE,
    rowId: ID.unique(),
    data: {
      title,
      slug,
      excerpt,
      content,
      category,
      status,
      authorId: userId,
    },
    permissions: [
      Permission.update(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ],
  });
}

// Editar
export async function updatePost(rowId, data) {
  return tablesDB.updateRow({
    databaseId: DB,
    tableId: TABLE,
    rowId,
    data,
  });
}

// Apagar
export async function deletePost(rowId) {
  return tablesDB.deleteRow({
    databaseId: DB,
    tableId: TABLE,
    rowId,
  });
}

export async function getPostBySlug(slug) {
  const res = await tablesDB.listRows({
    databaseId: DB,
    tableId: TABLE,
    queries: [Query.equal("slug", slug), Query.limit(1)],
  });
  return res.rows[0] ?? null;
}
