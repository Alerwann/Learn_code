CREATE TABLE balise_info(
    balise_id INT AUTO_INCREMENT PRIMARY KEY,
    balise_type VARCHAR(255) NOT NULL,
    balise_name VARCHAR(255) NOT NULL,
    balise_exemple VARCHAR(255) NOT NULL,
    balise_explication TEXT NOT NULL
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE all_definition(
    def_id INT AUTO_INCREMENT PRIMARY KEY,
    def_name VARCHAR(255) NOT NULL,
    def_description TEXT NOT NULL,
    def_category VARCHAR(255)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE subject_learn(
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    subject_name VARCHAR(100) NOT NULL UNIQUE,
    subject_theme VARCHAR(100) NOT NULL,
    INDEX idx_subject_name (subject_name)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE search_error_exo(
    search_error_id INT AUTO_INCREMENT PRIMARY KEY,
    search_error_question VARCHAR(255) NOT NULL,
    search_error_response INT NOT NULL,
    search_error_explication TEXT NOT NULL,
    search_error_img VARCHAR(512),
    subject_name VARCHAR(255) NOT NULL,
    CONSTRAINT fk_search_subject FOREIGN KEY (subject_name) REFERENCES subject_learn(subject_name)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE role(
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE users(
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_pseudo VARCHAR(50) NOT NULL,
    user_email VARCHAR(255) NOT NULL,
    user_password VARCHAR(255) NOT NULL,
    user_status BOOLEAN DEFAULT TRUE,
    user_role int DEFAULT 2,
    CONSTRAINT fk_user_role FOREIGN KEY (user_role) REFERENCES role(role_id)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;