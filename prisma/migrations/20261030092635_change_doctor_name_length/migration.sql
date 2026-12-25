/*
  Warnings:

  - You are about to alter the column `doctorName` on the `VisitHistory` table. The data in that column could be lost. The data in that column will be cast from `VarChar(100)` to `VarChar(50)`.

*/
-- AlterTable
ALTER TABLE "VisitHistory" ALTER COLUMN "doctorName" SET DATA TYPE VARCHAR(50);
