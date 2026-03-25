-- Update SMTP Records table to match form requirements
-- Run this script to ensure the table structure is optimal

USE emailert;

-- Make sure the table structure matches our form requirements
ALTER TABLE smtp_records 
MODIFY COLUMN name VARCHAR(100) NOT NULL,
MODIFY COLUMN host VARCHAR(255) NOT NULL,
MODIFY COLUMN port INT NOT NULL,
MODIFY COLUMN username VARCHAR(100) NULL,
MODIFY COLUMN password_encrypted TEXT NULL,
MODIFY COLUMN encryption_type ENUM('none', 'ssl', 'tls') NOT NULL DEFAULT 'none',
MODIFY COLUMN is_active BOOLEAN DEFAULT TRUE;

-- Add indexes for better performance
CREATE INDEX idx_smtp_user_active ON smtp_records(user_id, is_active);

-- Update any existing records to have proper defaults
UPDATE smtp_records 
SET encryption_type = 'none' 
WHERE encryption_type IS NULL OR encryption_type = '';

UPDATE smtp_records 
SET is_active = TRUE 
WHERE is_active IS NULL;

-- Show the updated table structure
DESCRIBE smtp_records;

SELECT 'SMTP Records table updated successfully!' as message;
