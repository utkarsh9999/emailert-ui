-- Emailert Database Setup Script
-- Run this script in your MySQL database to create the required tables

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS emailert;
USE emailert;

-- Users table (for authentication and user management)
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- SMTP configurations for email sending
CREATE TABLE IF NOT EXISTS smtp_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    host VARCHAR(255) NOT NULL,
    port INT NOT NULL,
    username VARCHAR(100),
    password_encrypted TEXT,
    encryption_type ENUM('none', 'ssl', 'tls') DEFAULT 'none',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Contact lists for organizing recipients
CREATE TABLE IF NOT EXISTS contact_lists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Individual contacts
CREATE TABLE IF NOT EXISTS contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    contact_list_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (contact_list_id) REFERENCES contact_lists(id) ON DELETE CASCADE,
    UNIQUE KEY unique_email_in_list (contact_list_id, email)
);

-- Email templates
CREATE TABLE IF NOT EXISTS email_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    html_content LONGTEXT,
    text_content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Email campaigns
CREATE TABLE IF NOT EXISTS campaigns (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    smtp_record_id INT NOT NULL,
    template_id INT NOT NULL,
    contact_list_id INT NOT NULL,
    status ENUM('draft', 'scheduled', 'sending', 'completed', 'paused', 'failed') DEFAULT 'draft',
    scheduled_at TIMESTAMP NULL,
    started_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    total_recipients INT DEFAULT 0,
    sent_count INT DEFAULT 0,
    failed_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (smtp_record_id) REFERENCES smtp_records(id) ON DELETE RESTRICT,
    FOREIGN KEY (template_id) REFERENCES email_templates(id) ON DELETE RESTRICT,
    FOREIGN KEY (contact_list_id) REFERENCES contact_lists(id) ON DELETE RESTRICT
);

-- Campaign execution logs for tracking individual email sends
CREATE TABLE IF NOT EXISTS campaign_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    campaign_id INT NOT NULL,
    contact_id INT NOT NULL,
    email VARCHAR(100) NOT NULL,
    status ENUM('pending', 'sent', 'delivered', 'opened', 'clicked', 'bounced', 'failed') DEFAULT 'pending',
    error_message TEXT,
    sent_at TIMESTAMP NULL,
    delivered_at TIMESTAMP NULL,
    opened_at TIMESTAMP NULL,
    clicked_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id) ON DELETE CASCADE,
    FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
);

-- Indexes for performance optimization
CREATE INDEX idx_campaigns_user_status ON campaigns(user_id, status);
CREATE INDEX idx_campaign_logs_campaign_status ON campaign_logs(campaign_id, status);
CREATE INDEX idx_contacts_list ON contacts(contact_list_id);
CREATE INDEX idx_templates_user ON email_templates(user_id);
CREATE INDEX idx_smtp_user ON smtp_records(user_id);

-- Insert a default user for testing (password: admin123)
INSERT IGNORE INTO users (username, email, password_hash) 
VALUES ('admin', 'admin@emailert.com', '$2b$10$rQZ8kHWKqGYQkQKqQqQqQuQqQqQqQqQqQqQqQqQqQqQqQqQqQqQqQ');

-- Sample data for testing
INSERT IGNORE INTO smtp_records (user_id, name, host, port, username, encryption_type) 
VALUES (1, 'Local SMTP', 'localhost', 587, 'test@example.com', 'tls');

INSERT IGNORE INTO contact_lists (user_id, name, description) 
VALUES (1, 'Test Contacts', 'Sample contact list for testing');

INSERT IGNORE INTO email_templates (user_id, name, description, subject, html_content) 
VALUES (1, 'Welcome Template', 'Welcome email template', 'Welcome to Emailert!', 
'<h1>Welcome!</h1><p>Thank you for joining Emailert.</p>');

SELECT 'Database setup completed successfully!' as message;
