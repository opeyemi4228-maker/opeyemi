-- CreateTable
CREATE TABLE "PageView" (
    "id" BIGSERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "visitor" CHAR(32) NOT NULL,
    "path" VARCHAR(200) NOT NULL,
    "entry" BOOLEAN NOT NULL DEFAULT true,
    "source" VARCHAR(80),
    "country" CHAR(2),
    "region" VARCHAR(10),
    "city" VARCHAR(100),
    "device" VARCHAR(10) NOT NULL,
    "browser" VARCHAR(20) NOT NULL,
    "os" VARCHAR(20) NOT NULL,

    CONSTRAINT "PageView_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PageView_createdAt_idx" ON "PageView"("createdAt");

-- CreateIndex
CREATE INDEX "PageView_visitor_createdAt_idx" ON "PageView"("visitor", "createdAt");
