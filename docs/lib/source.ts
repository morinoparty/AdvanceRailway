import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { icons } from "lucide-react";
import { createElement } from "react";

// 本文と目次はページの描画時に `page.data.load()` で読み込む（fumadocs-mdx 16 の既定の async コレクション）。
// getText("processed") 用の処理済み Markdown は既定で有効。
const docs = defineDocs({
    dir: "content/docs",
    docs: {
        schema: pageSchema,
    },
    meta: {
        schema: metaSchema,
    },
});

export const source = loader({
    baseUrl: "/docs",
    source: docs.toFumadocsSource(),
    icon(icon) {
        if (icon && icon in icons) {
            return createElement(icons[icon as keyof typeof icons]);
        }
    },
});
