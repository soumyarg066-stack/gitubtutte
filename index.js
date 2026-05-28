-- ============================================================
-- Deepfake Detection & Fake Media Verification System
-- MySQL Database Schema
-- File: database/schema.sql
-- ============================================================

-- Create and use the database
CREATE DATABASE IF NOT EXISTS deepfake_detection;
USE deepfake_detection;

-- ============================================================
-- TABLE 1: users
-- Stores registered user information
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,         -- Bcrypt hashed
    full_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- TABLE 2: admins
-- Stores admin accounts for the investigation panel
-- ============================================================
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,         -- Bcrypt hashed
    full_name VARCHAR(100),
    role ENUM('super_admin', 'moderator') DEFAULT 'moderator',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
);

-- ============================================================
-- TABLE 3: uploaded_media
-- Records every uploaded image/video
-- ============================================================
CREATE TABLE IF NOT EXISTS uploaded_media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    stored_filename VARCHAR(255) NOT NULL,  -- UUID-based server filename
    file_type ENUM('image', 'video') NOT NULL,
    file_size INT NOT NULL,                 -- Size in bytes
    mime_type VARCHAR(100),
    file_path VARCHAR(500),
    upload_status ENUM('pending', 'processing', 'completed', 'failed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================================
-- TABLE 4: scan_results
-- Stores AI analysis results for each uploaded media
-- ============================================================
CREATE TABLE IF NOT EXISTS scan_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    media_id INT NOT NULL UNIQUE,           -- 1-to-1 with uploaded_media
    authenticity_score DECIMAL(5,2),        -- 0.00 to 100.00
    is_fake BOOLEAN,                        -- TRUE if fake
    confidence_level ENUM('low', 'medium', 'high') DEFAULT 'medium',
    detection_method VARCHAR(100),
    metadata_analysis TEXT,                 -- JSON string of metadata findings
    pixel_analysis TEXT,                    -- JSON string of pixel-level findings
    frame_analysis TEXT,                    -- JSON string for video frame data
    risk_level ENUM('safe', 'suspicious', 'high_risk') DEFAULT 'safe',
    scan_duration_ms INT,                   -- Time taken to scan
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (media_id) REFERENCES uploaded_media(id) ON DELETE CASCADE
);

-- ============================================================
-- TABLE 5: fake_reports
-- User-submitted reports for suspicious media
-- ============================================================
CREATE TABLE IF NOT EXISTS fake_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    media_id INT,                           -- Can be null if URL-based report
    reported_by INT NOT NULL,               -- FK to users
    report_reason ENUM(
        'deepfake_face',
        'manipulated_background',
        'ai_generated',
        'doctored_video',
        'false_identity',
        'other'
    ) NOT NULL,
    description TEXT,
    source_url VARCHAR(500),               -- Where they found the media
    report_status ENUM('pending', 'under_review', 'resolved', 'dismissed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (media_id) REFERENCES uploaded_media(id) ON DELETE SET NULL,
    FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================================
-- TABLE 6: investigation_logs
-- Admin actions and investigation notes
-- ============================================================
CREATE TABLE IF NOT EXISTS investigation_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_id INT,
    media_id INT,
    admin_id INT NOT NULL,
    action ENUM('reviewed', 'flagged', 'cleared', 'deleted', 'escalated') NOT NULL,
    notes TEXT,
    previous_status VARCHAR(50),
    new_status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (report_id) REFERENCES fake_reports(id) ON DELETE SET NULL,
    FOREIGN KEY (media_id) REFERENCES uploaded_media(id) ON DELETE SET NULL,
    FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
);

-- ============================================================
-- SAMPLE DATA
-- ============================================================

-- Sample Users (passwords are bcrypt hash of "password123")
INSERT INTO users (username, email, password, full_name) VALUES
('john_doe', 'john@example.com', '$2b$10$rBV2JDeWW3.vKmBBh5qOi.HiEIBZuFpJiEhTVZmoBL8u3rFdOKB0m', 'John Doe'),
('jane_smith', 'jane@example.com', '$2b$10$rBV2JDeWW3.vKmBBh5qOi.HiEIBZuFpJiEhTVZmoBL8u3rFdOKB0m', 'Jane Smith'),
('mike_jones', 'mike@example.com', '$2b$10$rBV2JDeWW3.vKmBBh5qOi.HiEIBZuFpJiEhTVZmoBL8u3rFdOKB0m', 'Mike Jones');

-- Sample Admin (password: admin123)
INSERT INTO admins (username, email, password, full_name, role) VALUES
('admin', 'admin@deepfake.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'System Admin', 'super_admin'),
('moderator1', 'mod@deepfake.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Moderator One', 'moderator');

-- Sample Uploaded Media
INSERT INTO uploaded_media (user_id, original_filename, stored_filename, file_type, file_size, mime_type, upload_status) VALUES
(1, 'profile_photo.jpg', 'media_001_abc123.jpg', 'image', 204800, 'image/jpeg', 'completed'),
(1, 'news_clip.mp4', 'media_002_def456.mp4', 'video', 5242880, 'video/mp4', 'completed'),
(2, 'document_scan.png', 'media_003_ghi789.png', 'image', 102400, 'image/png', 'completed'),
(3, 'interview_video.mp4', 'media_004_jkl012.mp4', 'video', 10485760, 'video/mp4', 'completed'),
(2, 'avatar.jpg', 'media_005_mno345.jpg', 'image', 51200, 'image/jpeg', 'completed');

-- Sample Scan Results
INSERT INTO scan_results (media_id, authenticity_score, is_fake, confidence_level, detection_method, risk_level, scan_duration_ms) VALUES
(1, 87.50, FALSE, 'high', 'metadata+pixel_analysis', 'safe', 1243),
(2, 23.40, TRUE, 'high', 'frame_analysis+metadata', 'high_risk', 3891),
(3, 65.20, FALSE, 'medium', 'metadata+pixel_analysis', 'suspicious', 987),
(4, 18.70, TRUE, 'high', 'frame_analysis+ai_simulation', 'high_risk', 5432),
(5, 91.30, FALSE, 'high', 'metadata+pixel_analysis', 'safe', 743);

-- Sample Fake Reports
INSERT INTO fake_reports (media_id, reported_by, report_reason, description, report_status) VALUES
(2, 1, 'deepfake_face', 'The face in this video appears digitally replaced. Skin texture is inconsistent.', 'under_review'),
(4, 2, 'doctored_video', 'Audio and video are out of sync. Background shows artifacts.', 'pending'),
(3, 3, 'ai_generated', 'This image looks AI-generated. No visible noise grain natural to cameras.', 'pending');

-- Sample Investigation Logs
INSERT INTO investigation_logs (report_id, media_id, admin_id, action, notes, previous_status, new_status) VALUES
(1, 2, 1, 'reviewed', 'Confirmed deepfake using frame analysis. High GAN artifacts visible.', 'pending', 'under_review'),
(2, 4, 1, 'flagged', 'Multiple indicators of video manipulation found.', 'pending', 'under_review');

-- ============================================================
-- Useful Views (optional, for quick reporting)
-- ============================================================

-- View: Full scan summary
CREATE OR REPLACE VIEW v_scan_summary AS
SELECT 
    um.id AS media_id,
    u.username,
    um.original_filename,
    um.file_type,
    sr.authenticity_score,
    sr.is_fake,
    sr.risk_level,
    sr.confidence_level,
    um.created_at
FROM uploaded_media um
JOIN users u ON um.user_id = u.id
LEFT JOIN scan_results sr ON um.id = sr.media_id;

-- View: Open reports
CREATE OR REPLACE VIEW v_open_reports AS
SELECT 
    fr.id,
    fr.report_reason,
    fr.description,
    fr.report_status,
    u.username AS reported_by,
    um.original_filename,
    fr.created_at
FROM fake_reports fr
JOIN users u ON fr.reported_by = u.id
LEFT JOIN uploaded_media um ON fr.media_id = um.id
WHERE fr.report_status IN ('pending', 'under_review');

SELECT 'Database schema created successfully!' AS Status;
