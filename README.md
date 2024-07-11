### コンテナに入ったら↓

```
npm install
npm run dev
```

```
open http://localhost:9000
```

### コンテナ立ち上げ

```bash
docker compose up
```

### Docker コンテナの入り方

```bash
docker exec -it prisma_tutorial_app bash
```

### schema をいじったら

//schemaをいじったら以下を実行

```bash
npm run generate //typescriptの型を作ってくれる
npm run migrate //マイグレーションファイルをつくる
```

### DB の中身の確認

```bash
npm run studio //http://localhost:5555/でDBが確認できる
```
