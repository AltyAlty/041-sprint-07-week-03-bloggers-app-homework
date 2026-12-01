import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserGameStatisticsEntity1796129954909 implements MigrationInterface {
  name = 'AddUserGameStatisticsEntity1796129954909';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "user_game_statistics" ("id" uuid NOT NULL, "user_id" uuid NOT NULL, "sum_score" integer NOT NULL DEFAULT '0', "avg_scores" numeric(4,2) NOT NULL DEFAULT '0', "games_count" integer NOT NULL DEFAULT '0', "wins_count" integer NOT NULL DEFAULT '0', "losses_count" integer NOT NULL DEFAULT '0', "draws_count" integer NOT NULL DEFAULT '0', CONSTRAINT "REL_ea70c9772cbb7b4c8fdb92e1b9" UNIQUE ("user_id"), CONSTRAINT "CHK_user_game_statistics_avg_scores_matches_sum_score" CHECK ("avg_scores" = COALESCE(ROUND("sum_score"::numeric / NULLIF("games_count", 0), 2), 0)), CONSTRAINT "CHK_user_game_statistics_games_count_equals_results_sum" CHECK ("games_count" = "wins_count" + "losses_count" + "draws_count"), CONSTRAINT "CHK_user_game_statistics_values_non_negative" CHECK ("sum_score" >= 0 AND "games_count" >= 0 AND "wins_count" >= 0 AND "losses_count" >= 0 AND "draws_count" >= 0), CONSTRAINT "PK_0ce9baaf6ccf71bdba522554ba3" PRIMARY KEY ("id"))`
    );

    await queryRunner.query(
      `ALTER TABLE "user_game_statistics" ADD CONSTRAINT "FK_ea70c9772cbb7b4c8fdb92e1b96" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user_game_statistics" DROP CONSTRAINT "FK_ea70c9772cbb7b4c8fdb92e1b96"`);
    await queryRunner.query(`DROP TABLE "user_game_statistics"`);
  }
}
