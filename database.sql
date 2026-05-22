-- Database setup for HMS Doctor Management CRUD
-- Recreated from kishan0725's Hospital-Management-System

CREATE DATABASE IF NOT EXISTS `myhmsdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `myhmsdb`;

-- --------------------------------------------------------
-- Table structure for table `doctors`
-- --------------------------------------------------------

DROP TABLE IF EXISTS `doctors`;
CREATE TABLE `doctors` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `specialization` varchar(100) NOT NULL,
  `docFees` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Dumping data for table `doctors` (Sample Records)
-- --------------------------------------------------------

INSERT INTO `doctors` (`name`, `email`, `password`, `specialization`, `docFees`, `created_at`, `updated_at`) VALUES
('Dr. John Smith', 'john.smith@hospital.com', '$2y$12$Z0pE4eXQ4o.y2Z0xN8Pze.eF1kX5j3J2Z2qG7c8K9H1L0X2t2z0qG', 'Cardiology', 150.00, NOW(), NOW()),
('Dr. Sarah Jenkins', 'sarah.jenkins@hospital.com', '$2y$12$Z0pE4eXQ4o.y2Z0xN8Pze.eF1kX5j3J2Z2qG7c8K9H1L0X2t2z0qG', 'Pediatrics', 120.00, NOW(), NOW()),
('Dr. Michael Chang', 'michael.chang@hospital.com', '$2y$12$Z0pE4eXQ4o.y2Z0xN8Pze.eF1kX5j3J2Z2qG7c8K9H1L0X2t2z0qG', 'Dermatology', 100.00, NOW(), NOW()),
('Dr. Emily Watson', 'emily.watson@hospital.com', '$2y$12$Z0pE4eXQ4o.y2Z0xN8Pze.eF1kX5j3J2Z2qG7c8K9H1L0X2t2z0qG', 'Neurology', 200.00, NOW(), NOW()),
('Dr. Robert Patel', 'robert.patel@hospital.com', '$2y$12$Z0pE4eXQ4o.y2Z0xN8Pze.eF1kX5j3J2Z2qG7c8K9H1L0X2t2z0qG', 'General Medicine', 80.00, NOW(), NOW());
