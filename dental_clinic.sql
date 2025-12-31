



CREATE DATABASE IF NOT EXISTS `dental_clinic` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `dental_clinic`;


SET FOREIGN_KEY_CHECKS = 0;


DROP TABLE IF EXISTS `appointments`;
DROP TABLE IF EXISTS `dentists`;
DROP TABLE IF EXISTS `users`;


CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) NOT NULL DEFAULT 'patient',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `dentists` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `specialty` VARCHAR(255),
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE `appointments` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `dentist_id` INT UNSIGNED NOT NULL,
  `date` DATETIME NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'pending',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_appointments_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_appointments_dentist` FOREIGN KEY (`dentist_id`) REFERENCES `dentists`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


SET FOREIGN_KEY_CHECKS = 1;



INSERT INTO `users` (`id`,`name`,`email`,`password`,`role`) VALUES
(1, 'Admin','admin@clinic.com','$2a$10$8408AUqwsS0NLqdY8HQ.n.DeDJ.HAuz52RMrioCsIHDPShl8EBQ3S','admin'),
(2, 'John Doe','john@example.com','$2a$10$Hd1IXQjRJ9jpZvnlLNJSlurYaJCrTc74mrsGS8mruHp9JGjDe7C/S','patient');


INSERT INTO `dentists` (`id`,`name`,`specialty`) VALUES
(1, 'Dr. Alice Smith', 'Orthodontics'),
(2, 'Dr. Clara Jones', 'Endodontics');


INSERT INTO `appointments` (`id`,`user_id`,`dentist_id`,`date`,`status`) VALUES
(1, 2, 1, '2026-01-10 10:00:00', 'confirmed');


