-- CreateTable
CREATE TABLE "Learn1" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "type" TEXT,
    "des" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Learn1_pkey" PRIMARY KEY ("id")
);
