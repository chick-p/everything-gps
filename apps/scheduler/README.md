# everything-gps(scheduler)

## Development

1. Install dependencies:

   ```shell
   pnpm install
   ```

1. Copy `cloudflare.config.ts.sample` to `cloudflare.config.ts`.

1. Set up the values in `cloudflare.config.ts`.
   - `<YOUR_DB_ID>` - The ID of the database. `cf d1` commands accept only a UUID, so use any random UUID if you only work locally.
   - `<YOUR_WEB_URL>` - The URL of the everything-gps web app.
   - cron job

1. Set `SLACK_WEBHOOK_URL` in `.dev.vars`:

   ```shell
   echo "SLACK_WEBHOOK_URL=<YOUR_WEBHOOK_URL>" > .dev.vars
   ```

1. Setup DB:

   ```shell
   # Create migration files
   pnpm exec drizzle-kit generate

   # Run migration
   pnpm exec cf d1 migrations apply <YOUR_DB_ID> --local --dir drizzle/migrations

   # Add dummy data
   pnpm exec cf d1 raw <YOUR_DB_ID> --local \
     --sql="INSERT INTO Locations (name, lat, lng) VALUES ('Himeji Castle', '34.8394324', '134.693894'), ('Matsuyama Castle', '36.2386483', '137.9688873')"
   ```

1. Run the following commands:

   ```shell
   # Start the dev server
   pnpm run dev

   # Run the scheduled handler
   curl -X POST "http://localhost:5173/cdn-cgi/local/explorer/api/local/scheduled?worker=everything-gps-scheduler" \
     -H "Content-Type: application/json" \
     -d '{"cron":"0 0 * * SAT"}'
   ```

## Deploy

Set the Slack webhook URL as a secret (first time only):

```shell
pnpm exec cf workers secrets update SLACK_WEBHOOK_URL --worker everything-gps-scheduler
```

Deploy app to Cloudflare Workers:

```shell
pnpm run deploy
```
