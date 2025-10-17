/*
  Warnings:

  - You are about to drop the column `expiresAt` on the `Donation` table. All the data in the column will be lost.
  - You are about to drop the column `foodType` on the `Donation` table. All the data in the column will be lost.
  - Made the column `description` on table `Donation` required. This step will fail if there are existing NULL values in that column.
  - Made the column `phone` on table `Ngo` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Donation" DROP COLUMN "expiresAt",
DROP COLUMN "foodType",
ALTER COLUMN "description" SET NOT NULL;

-- AlterTable
ALTER TABLE "Ngo" ALTER COLUMN "phone" SET NOT NULL;
