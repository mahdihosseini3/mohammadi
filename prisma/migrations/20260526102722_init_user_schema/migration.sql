-- CreateTable
CREATE TABLE "Learn" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "type" TEXT,
    "des" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Learn_pkey" PRIMARY KEY ("id")
);
