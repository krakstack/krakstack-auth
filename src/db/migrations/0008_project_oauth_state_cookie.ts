import { Effect } from "effect";
import { SqlClient } from "effect/sql";

export default Effect.gen(function* () {
  const sql = yield* SqlClient.SqlClient;
  yield* sql`
    ALTER TABLE project_oauth_flow
    ADD COLUMN IF NOT EXISTS state_cookie_hash text
  `;
});
