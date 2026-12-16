export const appName = "AdvanceRailway";
// ドキュメントはサイトのルートに置く (トップページがドキュメントの index になる)
export const docsRoute = "/";

export const gitConfig = {
    user: "morinoparty",
    repo: "AdvanceRailway",
    branch: "master",
};

// Modrinth で公開したら、プロジェクトの URL (例: https://modrinth.com/plugin/advancerailway) を設定する。undefined の間はリンクを表示しない
export const modrinthUrl: string | undefined = undefined;

// BASE_URL は Vite の base (例: /advancerailway/<sha>/docs/、GitHub Pages のカスタムドメインなら /)。静的ファイルの URL には base を付ける
export const searchIndexUrl = `${import.meta.env.BASE_URL}api/search.json`;
export const docsIndexUrl = `${import.meta.env.BASE_URL}api/docs.json`;

// ドキュメントの全文 (src/routes/llms-full[.]txt.ts)。base は fumadocs-ui のボタンが付けるため含めない
export const llmsFullPath = "/llms-full.txt";
