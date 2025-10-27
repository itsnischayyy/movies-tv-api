-- CreateTable
CREATE TABLE `movies_tv_shows` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `type` ENUM('Movie', 'TV Show') NOT NULL,
    `director` VARCHAR(255) NOT NULL,
    `budget` DECIMAL(15, 2) NULL,
    `location` VARCHAR(255) NOT NULL,
    `duration` INTEGER NOT NULL,
    `year` INTEGER NOT NULL,
    `genre` VARCHAR(100) NULL,
    `rating` DECIMAL(3, 1) NULL,
    `description` TEXT NULL,
    `is_favorite` BOOLEAN NOT NULL DEFAULT false,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    INDEX `movies_tv_shows_type_idx`(`type`),
    INDEX `movies_tv_shows_year_idx`(`year`),
    INDEX `movies_tv_shows_rating_idx`(`rating`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
