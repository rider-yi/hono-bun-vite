## 起動方法

### 事前準備

```zsh
mise install
```

### セットアップ

リポジトリ直下で依存関係をインストールします。

```zsh
bun install
```

### 開発サーバ起動

バックエンドとフロントエンドをそれぞれ起動します（ターミナルを2つ使うのが簡単です）。

- **backend**（Hono / Bun、`http://localhost:3000`）

```zsh
cd backend
bun dev
```

- **frontend**（Vite / React、`http://localhost:5173` がデフォルト）

```zsh
cd frontend
bun dev
```

### 動作確認

1. http://localhost:5173 をブラウザで開く
2. 画面が表示されたら `Click to call RPC` を押下して疎通を確認する
