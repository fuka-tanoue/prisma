-- CreateTable
CREATE TABLE `HashTag` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `HashTag_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_HashTagToTweet` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_HashTagToTweet_AB_unique`(`A`, `B`),
    INDEX `_HashTagToTweet_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_HashTagToTweet` ADD CONSTRAINT `_HashTagToTweet_A_fkey` FOREIGN KEY (`A`) REFERENCES `HashTag`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_HashTagToTweet` ADD CONSTRAINT `_HashTagToTweet_B_fkey` FOREIGN KEY (`B`) REFERENCES `Tweet`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
