# everything-gps(web)

## Development

Install dependencies:

```shell
pnpm install
```

Copy `cloudflare.config.ts.sample` to `cloudflare.config.ts` and replace `<YOUR_DB_ID>` with the ID of the D1 database.
`cf d1` commands accept only a UUID, so use any random UUID if you only work locally.

Setup D1:

```shell
# Create database
pnpm exec cf d1 create --name everything-gps-database

# Create migration files
pnpm exec drizzle-kit generate

# Run migration
pnpm exec cf d1 migrations apply <YOUR_DB_ID> --local --dir drizzle/migrations

# Add dummy data
pnpm exec cf d1 raw <YOUR_DB_ID> --local \
  --sql="INSERT INTO Locations (name, lat, lng) VALUES ('Himeji Castle', '34.8394324', '134.693894'), ('Matsuyama Castle', '36.2386483', '137.9688873')"
```

Start the dev server:

```shell
pnpm run dev
```

Run tests:

```shell
pnpm test
```

## Deploy

Apply migrations to the remote DB:

```shell
pnpm exec cf d1 migrations apply <YOUR_DB_ID> --dir drizzle/migrations
```

Deploy app to Cloudflare Workers:

```shell
pnpm run deploy
```
