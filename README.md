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
docker comose up
```

### Docker コンテナの入り方

```bash
docker exec -it prisma_tutorial_app bash
```

### schema をいじったら

```bash
npm run generate //typescriptの型を作ってくれる
npm run migrate
```

### DB の中身の確認

```bash
npm run studio
```
