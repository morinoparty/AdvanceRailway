import {
	remarkDirectiveAdmonition,
	remarkMdxMermaid,
} from "fumadocs-core/mdx-plugins";
import { defineConfig } from "fumadocs-mdx/config";
import remarkDirective from "remark-directive";

// fumadocs-mdx 16 以降、コレクションは lib/source.ts で Macro API（fumadocs-mdx/macro）により定義する。
// このファイルにはグローバルな MDX オプションだけを置く。

export default defineConfig({
	mdxOptions: {
		remarkPlugins: [
			remarkMdxMermaid,
			remarkDirective,
			remarkDirectiveAdmonition,
		],
	},
});
