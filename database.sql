-- Create Database
CREATE DATABASE IF NOT EXISTS weather_app;
USE weather_app;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Favorites Table
CREATE TABLE IF NOT EXISTS favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    city_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_city (user_id, city_name)
);

-- Sample Data (Optional)
-- Note: Passwords must be hashed using bcrypt in the app. These are plain text for illustration only.
-- INSERT INTO users (name, email, password) VALUES ('John Doe', 'john@example.com', 'password123');
-- INSERT INTO favorites (user_id, city_name) VALUES (1, 'London');
-- INSERT INTO favorites (user_id, city_name) VALUES (1, 'Tokyo');
