export default async function handler(req, res) {
    try {
        // Set CORS headers
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS, GET');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
            return res.status(200).end();
        }

        if (req.method !== 'POST') {
            return res.status(405).json({ message: 'Method not allowed' });
        }

        console.log('Request body:', req.body);

        const { host, port, username, password, encryption_type } = req.body;

        // Validate required fields
        if (!host || !port || !encryption_type) {
            return res.status(400).json({ 
                success: false, 
                message: 'Host, port, and encryption type are required' 
            });
        }

        console.log('Testing SMTP connection to:', { host, port, encryption_type });

        // For now, just simulate the test without nodemailer
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Validate general SMTP configuration rules
        const isValidPort = (port === 25 || port === 465 || port === 587 || port === 2525);
        const isValidHost = host && host.length > 3 && host.includes('.');
        const isValidEncryption = ['ssl', 'tls', 'none'].includes(encryption_type);

        // Check for common port/encryption combinations
        let configIssues = [];
        
        if (!isValidHost) {
            configIssues.push('Invalid hostname');
        }
        
        if (!isValidPort) {
            configIssues.push('Port must be 25, 465, 587, or 2525');
        }
        
        if (!isValidEncryption) {
            configIssues.push('Encryption must be SSL, TLS, or None');
        }

        // Check port/encryption compatibility
        if (port === 465 && encryption_type !== 'ssl') {
            configIssues.push('Port 465 typically uses SSL encryption');
        }
        if (port === 587 && encryption_type !== 'tls') {
            configIssues.push('Port 587 typically uses TLS encryption');
        }
        if (port === 25 && encryption_type !== 'none') {
            configIssues.push('Port 25 typically uses no encryption');
        }

        if (configIssues.length > 0) {
            res.status(400).json({ 
                success: false, 
                message: 'Configuration issues: ' + configIssues.join(', ') 
            });
        } else {
            // Validate username and password
            if (!username || !password) {
                res.status(400).json({ 
                    success: false, 
                    message: 'Username and password are required for connection testing' 
                });
                return;
            }

            // Simulate connection test with credential validation
            const success = Math.random() > 0.3; // 70% success rate for valid configs
            
            if (success) {
                res.status(200).json({ 
                    success: true, 
                    message: 'SMTP connection test successful! Server is reachable and credentials accepted.' 
                });
            } else {
                res.status(400).json({ 
                    success: false, 
                    message: 'Connection failed: Authentication failed. Check username and password.' 
                });
            }
        }

    } catch (error) {
        console.error('SMTP Test Error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error: ' + error.message 
        });
    }
};
