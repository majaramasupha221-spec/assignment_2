CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200),
  email VARCHAR(200) UNIQUE,
  password VARCHAR(255),
  role VARCHAR(50) DEFAULT 'lecturer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_name VARCHAR(255),
  class_name VARCHAR(255),
  week_of_reporting VARCHAR(50),
  date_of_lecture DATE,
  course_name VARCHAR(255),
  course_code VARCHAR(100),
  lecturer_name VARCHAR(255),
  actual_students_present INT,
  total_registered_students INT,
  venue VARCHAR(255),
  scheduled_time VARCHAR(50),
  topic_taught TEXT,
  learning_outcomes TEXT,
  recommendations TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- sample user
INSERT IGNORE INTO users (name, email, password, role)
VALUES ('Admin User', 'admin@luct.edu', '$2b$10$XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', 'pl');

-- NOTE: replace password hash above with a real hash after you create a user via register
