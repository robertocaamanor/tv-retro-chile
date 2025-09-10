import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1757473759065 implements MigrationInterface {
    name = 'Init1757473759065'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "canal" ("id" SERIAL NOT NULL, "nombre" character varying NOT NULL, "descripcion" character varying, CONSTRAINT "PK_a99b36d49a5b9960449836f962f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "programacion" ("id" SERIAL NOT NULL, "dia" character varying NOT NULL, "hora" character varying NOT NULL, "nombre" character varying NOT NULL, "descripcion" character varying, "id_canal" integer, CONSTRAINT "PK_ce46224101f1f12a1deb0b5212a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "efemeride" ("id" SERIAL NOT NULL, "fecha" date NOT NULL, "titulo" character varying NOT NULL, "descripcion" character varying, CONSTRAINT "PK_ea0bd02e8a65888118be3838f47" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "programacion" ADD CONSTRAINT "FK_439e0d40ba51101507537837c96" FOREIGN KEY ("id_canal") REFERENCES "canal"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "programacion" DROP CONSTRAINT "FK_439e0d40ba51101507537837c96"`);
        await queryRunner.query(`DROP TABLE "efemeride"`);
        await queryRunner.query(`DROP TABLE "programacion"`);
        await queryRunner.query(`DROP TABLE "canal"`);
    }

}
