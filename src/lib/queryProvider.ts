import { User } from '@/store/types';

export interface LoginResponse {
    token: string;
    user: User;
}

export interface LoginRequest {
    email: string;
    password: string;
}

// Mock user database
const mockUsers = {
    // SUPER ADMIN - Multiple practices (3-4 practices)
    'superadmin@healtheligibility.com': {
        _id: 'super_admin_001',
        name: 'Sarah Johnson',
        email: 'superadmin@healtheligibility.com',
        mobile: '+1234567890',
        role: 'SUPER ADMIN',
        practices: [
            { _id: 'practice_001', name: 'Abstrakt Health Main Campus', npi: '1234567890', taxId: '12-3456789' },
            { _id: 'practice_002', name: 'Downtown Medical Center', npi: '2345678901', taxId: '23-4567890' },
            { _id: 'practice_003', name: 'Westside Specialty Clinic', npi: '3456789012', taxId: '34-5678901' },
            { _id: 'practice_004', name: 'Emergency Care Associates', npi: '4567890123', taxId: '45-6789012' }
        ],
        status: true,
        createdAt: new Date('2023-01-15'),
        updatedAt: new Date()
    },

    // AH ADMIN - Multiple practices (2-3 practices)
    'ahadmin@healtheligibility.com': {
        _id: 'ah_admin_001',
        name: 'Michael Chen',
        email: 'ahadmin@healtheligibility.com',
        mobile: '+1234567891',
        role: 'AH ADMIN',
        practices: [
            { _id: 'practice_001', name: 'Abstrakt Health Main Campus', npi: '1234567890', taxId: '12-3456789' },
            { _id: 'practice_005', name: 'AH Surgical Center', npi: '5678901234', taxId: '56-7890123' },
            { _id: 'practice_006', name: 'AH Diagnostic Imaging', npi: '6789012345', taxId: '67-8901234' }
        ],
        status: true,
        createdAt: new Date('2023-02-20'),
        updatedAt: new Date()
    },

    // AH ASSOCIATE - Multiple practices (2 practices)
    'ahassociate@healtheligibility.com': {
        _id: 'ah_associate_001',
        name: 'Emily Rodriguez',
        email: 'ahassociate@healtheligibility.com',
        mobile: '+1234567892',
        role: 'AH ASSOCIATE',
        practices: [
            { _id: 'practice_001', name: 'Abstrakt Health Main Campus', npi: '1234567890', taxId: '12-3456789' },
            { _id: 'practice_007', name: 'AH Primary Care Network', npi: '7890123456', taxId: '78-9012345' }
        ],
        status: true,
        createdAt: new Date('2023-03-10'),
        updatedAt: new Date()
    },

    // PRACTICE ADMIN - Single practice only
    'practiceadmin@healtheligibility.com': {
        _id: 'practice_admin_001',
        name: 'David Thompson',
        email: 'practiceadmin@healtheligibility.com',
        mobile: '+1234567893',
        role: 'PRACTICE ADMIN',
        practices: [
            { _id: 'practice_008', name: 'Riverside Family Practice', npi: '8901234567', taxId: '89-0123456' }
        ],
        status: true,
        createdAt: new Date('2023-04-05'),
        updatedAt: new Date()
    },

    // RCM USER - Single practice only
    'rcmuser@healtheligibility.com': {
        _id: 'rcm_user_001',
        name: 'Lisa Park',
        email: 'rcmuser@healtheligibility.com',
        mobile: '+1234567894',
        role: 'RCM USER',
        practices: [
            { _id: 'practice_009', name: 'Metro Cardiology Associates', npi: '9012345678', taxId: '90-1234567' }
        ],
        status: true,
        createdAt: new Date('2023-05-12'),
        updatedAt: new Date()
    },

    // Additional test users for different scenarios
    'practiceadmin2@healtheligibility.com': {
        _id: 'practice_admin_002',
        name: 'Jennifer Wilson',
        email: 'practiceadmin2@healtheligibility.com',
        mobile: '+1234567895',
        role: 'PRACTICE ADMIN',
        practices: [
            { _id: 'practice_010', name: 'Northshore Orthopedic Center', npi: '0123456789', taxId: '01-2345678' }
        ],
        status: true,
        createdAt: new Date('2023-06-18'),
        updatedAt: new Date()
    },

    'rcmuser2@healtheligibility.com': {
        _id: 'rcm_user_002',
        name: 'Robert Martinez',
        email: 'rcmuser2@healtheligibility.com',
        mobile: '+1234567896',
        role: 'RCM USER',
        practices: [
            { _id: 'practice_011', name: 'Pediatric Care Solutions', npi: '1122334455', taxId: '11-2233445' }
        ],
        status: true,
        createdAt: new Date('2023-07-22'),
        updatedAt: new Date()
    }
};

// Mock batch processing interfaces
export interface BatchJob {
    _id: string;
    fileName: string;
    isProcessed: 'Pending' | 'In-Progress' | 'Completed';
    entries: number;
    entriesProcessed: number;
    patients: { patient: string; isProcessed: boolean }[];
    processingTime: string;
    createdAt: string;
}

// Mock batch data
const mockBatchJobs: BatchJob[] = [
    {
        _id: 'batch_001',
        fileName: 'eligibilities_2024_01_15.csv',
        isProcessed: 'Completed',
        entries: 150,
        entriesProcessed: 150,
        patients: Array.from({ length: 150 }, (_, i) => ({
            patient: `Patient ${i + 1}`,
            isProcessed: true
        })),
        processingTime: '2 hrs 15 min',
        createdAt: '2024-01-15T10:30:00Z'
    },
    {
        _id: 'batch_002',
        fileName: 'eligibilities_2024_01_16.csv',
        isProcessed: 'In-Progress',
        entries: 200,
        entriesProcessed: 120,
        patients: Array.from({ length: 200 }, (_, i) => ({
            patient: `Patient ${i + 1}`,
            isProcessed: i < 120
        })),
        processingTime: '1 hr 30 min',
        createdAt: '2024-01-16T09:00:00Z'
    },
    {
        _id: 'batch_003',
        fileName: 'eligibilities_2024_01_17.csv',
        isProcessed: 'Pending',
        entries: 75,
        entriesProcessed: 0,
        patients: Array.from({ length: 75 }, (_, i) => ({
            patient: `Patient ${i + 1}`,
            isProcessed: false
        })),
        processingTime: '0 min',
        createdAt: '2024-01-17T14:20:00Z'
    }
];

// Mock batch processing functions
export const GetBatchList = async (token: string): Promise<BatchJob[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    return mockBatchJobs;
};

export const BulkEligibility = async (files: File[], token: string): Promise<{ success: boolean; batchId: string }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!token) {
        throw new Error('Authentication required');
    }

    if (!files || files.length === 0) {
        throw new Error('No files provided for processing');
    }

    // Simulate batch creation
    const newBatchId = `batch_${Date.now()}`;
    const totalEntries = files.reduce((sum, file) => {
        // Mock entry counting - in real scenario this would parse CSV
        return sum + Math.floor(Math.random() * 100) + 50;
    }, 0);

    const newBatch: BatchJob = {
        _id: newBatchId,
        fileName: files[0].name,
        isProcessed: 'Pending',
        entries: totalEntries,
        entriesProcessed: 0,
        patients: Array.from({ length: totalEntries }, (_, i) => ({
            patient: `Patient ${i + 1}`,
            isProcessed: false
        })),
        processingTime: '0 min',
        createdAt: new Date().toISOString()
    };

    // Add to mock data
    mockBatchJobs.unshift(newBatch);

    return { success: true, batchId: newBatchId };
};

// Mock login function that simulates API call
export const Login = async (credentials: LoginRequest): Promise<LoginResponse> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock validation - in real app this would be server-side
    if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required');
    }

    // Check if user exists in mock database
    const user = mockUsers[credentials.email as keyof typeof mockUsers];

    if (user && credentials.password === 'password123') {
        return {
            token: 'mock_token_' + Date.now(),
            user: {
                ...user,
                _id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role,
                organisations: [],
                practices: user.practices,
                status: user.status,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        };
    }

    // Mock error for invalid credentials
    throw new Error('Invalid email or password');
};

// User management API functions
export const UserList = async (token: string): Promise<any[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock user list data  
    return [
        {
            _id: 'user_001',
            userId: 'U001',
            name: 'John Smith',
            email: 'john.smith@clinic.com',
            mobile: '+1234567890',
            role: 'RCM USER',
            location: '123 Main St, City, State',
            lastLogin: '2024-12-20T10:30:00Z',
            organisationId: { _id: 'org_001', name: 'Downtown Medical Center' },
            status: true,
            createdAt: '2024-01-15T08:00:00Z',
            updatedAt: '2024-12-20T10:30:00Z'
        },
        {
            _id: 'user_002',
            userId: 'U002',
            name: 'Sarah Johnson',
            email: 'sarah.johnson@clinic.com',
            mobile: '+1234567891',
            role: 'PRACTICE ADMIN',
            location: '456 Oak Ave, City, State',
            lastLogin: '2024-12-19T15:45:00Z',
            organisationId: { _id: 'org_001', name: 'Downtown Medical Center' },
            status: true,
            createdAt: '2024-02-20T09:00:00Z',
            updatedAt: '2024-12-19T15:45:00Z'
        }
    ];
};

export const CreateUser = async (payload: { name: string; email: string; mobile: string; location: string; role?: string; joinDate?: string }, token: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Mock API response with all required fields
    return {
        _id: 'user_' + Date.now(),
        userId: 'U' + String(Date.now()).slice(-6),
        name: payload.name,
        email: payload.email,
        mobile: payload.mobile,
        role: payload.role || 'RCM_USER',
        location: payload.location,
        joinDate: payload.joinDate || new Date().toISOString().split('T')[0],
        lastLogin: null,
        organisationId: { _id: 'org_001', name: 'Default Organization' },
        status: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
};

export const GetUserDetails = async (userId: string, token: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
        _id: userId,
        userId: 'U001',
        name: 'John Smith',
        email: 'john.smith@clinic.com',
        mobile: '+1234567890',
        role: 'RCM USER',
        location: '123 Main St, City, State',
        lastLogin: '2024-12-20T10:30:00Z',
        organisationId: { _id: 'org_001', name: 'Downtown Medical Center' },
        status: true,
        createdAt: '2024-01-15T08:00:00Z',
        updatedAt: '2024-12-20T10:30:00Z'
    };
};

export const UpdateUser = async (payload: { id: string; name: string; email: string; mobile: string; location: string; role: string; joinDate?: string }, token: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    return {
        _id: payload.id,
        userId: 'U001',
        name: payload.name,
        email: payload.email,
        mobile: payload.mobile,
        role: payload.role,
        location: payload.location,
        joinDate: payload.joinDate || new Date().toISOString().split('T')[0],
        lastLogin: '2024-12-20T10:30:00Z',
        organisationId: { _id: 'org_001', name: 'Default Organization' },
        status: true,
        createdAt: '2024-01-15T08:00:00Z',
        updatedAt: new Date().toISOString()
    };
};

export const ChangeUserPassword = async (payload: { id: string; password: string; newPassword: string }, token: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
};

export const ToggleUserStatus = async (userId: string, token: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
};

// Payer Management API functions
export const PayerList = async (token: string): Promise<any[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Mock payer data
    return [
        {
            id: "AETNA001",
            name: "Aetna Health Insurance",
            type: "Insurance Provider",
            status: "Active",
            lastUpdated: "2024-12-20T10:30:00Z",
            added: "2024-01-15T08:00:00Z"
        },
        {
            id: "BCBS002",
            name: "Blue Cross Blue Shield",
            type: "Insurance Provider",
            status: "Active",
            lastUpdated: "2024-12-19T15:45:00Z",
            added: "2024-02-03T09:00:00Z"
        },
        {
            id: "CIGNA003",
            name: "Cigna Healthcare",
            type: "Insurance Provider",
            status: "Inactive",
            lastUpdated: "2024-12-17T12:20:00Z",
            added: "2024-03-10T10:30:00Z"
        },
        {
            id: "HUMN004",
            name: "Humana Inc.",
            type: "Insurance Provider",
            status: "Pending",
            lastUpdated: null,
            added: "2024-12-01T14:15:00Z"
        },
        {
            id: "UHC005",
            name: "UnitedHealthcare",
            type: "Insurance Provider",
            status: "Active",
            lastUpdated: "2024-12-20T09:15:00Z",
            added: "2024-11-22T11:00:00Z"
        }
    ];
};

// Audit Logs API functions
export const AuditLogsList = async (token: string): Promise<any[]> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    const users = [
        { name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hospital.com', practice: 'MedGroup Healthcare' },
        { name: 'Michael Chen', email: 'michael.chen@clinic.org', practice: 'City General Hospital' },
        { name: 'Emily Rodriguez', email: 'emily.rodriguez@health.gov', practice: 'Rural Health Network' },
        { name: 'David Williams', email: 'david.williams@medcenter.com', practice: 'St. Mary\'s Hospital' },
        { name: 'Jessica Brown', email: 'jessica.brown@healthcare.net', practice: 'HealthPlus Clinic' },
        { name: 'System', email: 'system@platform.com', practice: 'Platform System' }
    ];

    const actions = {
        'Authentication': ['User Login', 'User Logout', 'Failed Login', 'Password Reset', 'MFA Enabled'],
        'User Management': ['User Created', 'User Updated', 'User Deleted', 'Role Changed', 'Permissions Modified'],
        'Practice': ['Practice Created', 'Practice Updated', 'Settings Changed', 'API Key Rotated'],
        'API': ['API Call', 'Rate Limit Hit', 'Authentication Failed', 'Quota Exceeded'],
        'System': ['Database Backup', 'System Maintenance', 'Configuration Update'],
        'Security': ['Suspicious Activity', 'IP Blocked', 'Security Alert', 'Audit Export']
    };

    const statuses = ['Success', 'Warning', 'Error'];
    const ips = ['192.168.1.100', '192.168.1.105', '203.0.113.45', '198.51.100.10', '192.0.2.15'];

    const logs = [];

    for (let i = 0; i < 50; i++) {
        const user = users[Math.floor(Math.random() * users.length)];
        const actionType = Object.keys(actions)[Math.floor(Math.random() * Object.keys(actions).length)];
        const action = actions[actionType][Math.floor(Math.random() * actions[actionType].length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        logs.push({
            id: `log-${i + 1}`,
            timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
            user,
            action,
            actionType,
            ipAddress: ips[Math.floor(Math.random() * ips.length)],
            status,
            details: {
                description: `${action} performed by ${user.name}`,
                resource: actionType === 'Practice' ? 'Healthcare Corp' : undefined,
                metadata: {
                    userAgent: 'Chrome/120.0.0.0',
                    location: 'San Francisco, CA',
                    duration: Math.random() * 1000
                }
            }
        });
    }

    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

// Audit Logs interfaces and API functions
export interface AuditLog {
    id: string;
    timestamp: Date;
    user: {
        name: string;
        email: string;
        avatar?: string;
        practice: string;
    };
    action: string;
    actionType: 'Authentication' | 'User Management' | 'Practice' | 'API' | 'System' | 'Security';
    ipAddress: string;
    status: 'Success' | 'Warning' | 'Error';
    details: {
        description: string;
        resource?: string;
        metadata: Record<string, any>;
    };
}

export interface UseAuditLogsFilters {
    users: string[];
    practices: string[];
    searchText: string;
}

const generateAuditMockData = (): AuditLog[] => {
    const users = [
        { name: 'Dr. Sarah Johnson', email: 'sarah.johnson@hospital.com', practice: 'MedGroup Healthcare' },
        { name: 'Michael Chen', email: 'michael.chen@clinic.org', practice: 'City General Hospital' },
        { name: 'Emily Rodriguez', email: 'emily.rodriguez@health.gov', practice: 'Rural Health Network' },
        { name: 'David Williams', email: 'david.williams@medcenter.com', practice: 'St. Mary\'s Hospital' },
        { name: 'Jessica Brown', email: 'jessica.brown@healthcare.net', practice: 'HealthPlus Clinic' },
        { name: 'John Smith', email: 'john.smith@clinic.com', practice: 'Downtown Medical Center' },
        { name: 'System', email: 'system@platform.com', practice: 'Platform System' }
    ];

    const actions = {
        'Authentication': ['User Login', 'User Logout', 'Failed Login', 'Password Reset', 'MFA Enabled'],
        'User Management': ['User Created', 'User Updated', 'User Deleted', 'Role Changed', 'Permissions Modified'],
        'Practice': ['Practice Created', 'Practice Updated', 'Settings Changed', 'API Key Rotated'],
        'API': ['API Call', 'Rate Limit Hit', 'Authentication Failed', 'Quota Exceeded'],
        'System': ['Database Backup', 'System Maintenance', 'Configuration Update'],
        'Security': ['Suspicious Activity', 'IP Blocked', 'Security Alert', 'Audit Export']
    };

    const statuses: Array<'Success' | 'Warning' | 'Error'> = ['Success', 'Warning', 'Error'];
    const ips = ['192.168.1.100', '192.168.1.105', '203.0.113.45', '198.51.100.10', '192.0.2.15'];

    const logs: AuditLog[] = [];

    for (let i = 0; i < 50; i++) {
        const user = users[Math.floor(Math.random() * users.length)];
        const actionType = Object.keys(actions)[Math.floor(Math.random() * Object.keys(actions).length)] as keyof typeof actions;
        const action = actions[actionType][Math.floor(Math.random() * actions[actionType].length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        logs.push({
            id: `log-${i + 1}`,
            timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
            user,
            action,
            actionType,
            ipAddress: ips[Math.floor(Math.random() * ips.length)],
            status,
            details: {
                description: `${action} performed by ${user.name}`,
                resource: actionType === 'Practice' ? 'Healthcare Corp' : undefined,
                metadata: {
                    userAgent: 'Chrome/120.0.0.0',
                    location: 'San Francisco, CA',
                    duration: Math.random() * 1000
                }
            }
        });
    }

    return logs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

// Mock audit logs data
const mockAuditLogs = generateAuditMockData();

export const GetAuditLogs = async (token: string, filters?: UseAuditLogsFilters): Promise<AuditLog[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    let filteredLogs = [...mockAuditLogs];

    if (filters) {
        // Apply user filter
        if (filters.users.length > 0) {
            filteredLogs = filteredLogs.filter(log =>
                filters.users.includes(log.user.email)
            );
        }

        // Apply practice filter
        if (filters.practices.length > 0) {
            filteredLogs = filteredLogs.filter(log =>
                filters.practices.includes(log.user.practice)
            );
        }

        // Apply search filter
        if (filters.searchText) {
            const searchLower = filters.searchText.toLowerCase();
            filteredLogs = filteredLogs.filter(log =>
                log.action.toLowerCase().includes(searchLower) ||
                log.user.name.toLowerCase().includes(searchLower) ||
                log.user.email.toLowerCase().includes(searchLower) ||
                log.actionType.toLowerCase().includes(searchLower) ||
                log.details.description.toLowerCase().includes(searchLower)
            );
        }
    }

    return filteredLogs;
};

export const GetUserAuditLogs = async (token: string, userEmail: string): Promise<AuditLog[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!token) {
        throw new Error('Authentication required');
    }

    return mockAuditLogs.filter(log => log.user.email === userEmail);
};

// API Management interfaces and functions
export interface ApiConfig {
    id: string;
    name: string;
    organization: string;
    endpoint: string;
    status: 'active' | 'inactive' | 'error';
    lastSync: string;
    requestCount: number;
    subscriptionTier: 'basic' | 'premium' | 'enterprise';
    apiKey: string;
}

const mockApiConfigs: ApiConfig[] = [
    {
        id: '1',
        name: 'Availity Eligibility API',
        organization: 'MedGroup Healthcare',
        endpoint: 'https://api.availity.com/v1/eligibility',
        status: 'active',
        lastSync: '2 minutes ago',
        requestCount: 1250,
        subscriptionTier: 'enterprise',
        apiKey: 'ak_live_••••••••••••3f4a'
    },
    {
        id: '2',
        name: 'Claims Processing API',
        organization: 'City General Hospital',
        endpoint: 'https://api.availity.com/v1/claims',
        status: 'active',
        lastSync: '15 minutes ago',
        requestCount: 890,
        subscriptionTier: 'premium',
        apiKey: 'ak_live_••••••••••••7b2c'
    },
    {
        id: '3',
        name: 'Prior Auth API',
        organization: 'Rural Health Network',
        endpoint: 'https://api.availity.com/v1/prior-auth',
        status: 'error',
        lastSync: '2 hours ago',
        requestCount: 45,
        subscriptionTier: 'basic',
        apiKey: 'ak_live_••••••••••••9d8e'
    }
];

export const ApiConfigList = async (token: string): Promise<ApiConfig[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    return mockApiConfigs;
};

export const CreateApiConfig = async (payload: Omit<ApiConfig, 'id' | 'lastSync' | 'requestCount' | 'apiKey'>, token: string): Promise<ApiConfig> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    const newConfig: ApiConfig = {
        ...payload,
        id: 'api_' + Date.now(),
        lastSync: 'Just now',
        requestCount: 0,
        apiKey: `ak_live_${Math.random().toString(36).substring(2, 15)}`
    };

    mockApiConfigs.push(newConfig);
    return newConfig;
};

export const UpdateApiConfig = async (id: string, payload: Partial<ApiConfig>, token: string): Promise<ApiConfig> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    const configIndex = mockApiConfigs.findIndex(config => config.id === id);
    if (configIndex === -1) {
        throw new Error('API configuration not found');
    }

    mockApiConfigs[configIndex] = { ...mockApiConfigs[configIndex], ...payload };
    return mockApiConfigs[configIndex];
};

export const TestConnection = async (id: string, token: string): Promise<{ success: boolean; responseTime: number }> => {
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Mock test result
    const success = Math.random() > 0.2; // 80% success rate
    return {
        success,
        responseTime: Math.floor(Math.random() * 500) + 50
    };
};

export const RotateApiKey = async (id: string, token: string): Promise<{ apiKey: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    const newApiKey = `ak_live_${Math.random().toString(36).substring(2, 15)}`;

    const configIndex = mockApiConfigs.findIndex(config => config.id === id);
    if (configIndex !== -1) {
        mockApiConfigs[configIndex].apiKey = newApiKey;
    }

    return { apiKey: newApiKey };
};

// Security Management interfaces and functions
export interface SecuritySetting {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    category: 'authentication' | 'authorization' | 'monitoring' | 'compliance';
}

export interface SecurityAlert {
    id: string;
    title: string;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    timestamp: string;
    resolved: boolean;
}

const mockSecuritySettings: SecuritySetting[] = [
    {
        id: '1',
        name: 'Two-Factor Authentication',
        description: 'Require 2FA for all admin accounts',
        enabled: true,
        category: 'authentication'
    },
    {
        id: '2',
        name: 'Session Timeout',
        description: 'Auto logout after 30 minutes of inactivity',
        enabled: true,
        category: 'authentication'
    },
    {
        id: '3',
        name: 'IP Whitelist',
        description: 'Restrict access to approved IP addresses',
        enabled: false,
        category: 'authorization'
    },
    {
        id: '4',
        name: 'Failed Login Monitoring',
        description: 'Alert on multiple failed login attempts',
        enabled: true,
        category: 'monitoring'
    },
    {
        id: '5',
        name: 'HIPAA Compliance Mode',
        description: 'Enable enhanced audit logging for HIPAA',
        enabled: true,
        category: 'compliance'
    }
];

const mockSecurityAlerts: SecurityAlert[] = [
    {
        id: '1',
        title: 'Multiple Failed Login Attempts',
        description: 'User admin@test.com attempted login 5 times from IP 203.0.113.45',
        severity: 'high',
        timestamp: '2024-01-18 14:20:45',
        resolved: false
    },
    {
        id: '2',
        title: 'Unusual Access Pattern',
        description: 'User accessed system from new geographic location',
        severity: 'medium',
        timestamp: '2024-01-18 13:45:30',
        resolved: true
    },
    {
        id: '3',
        title: 'API Rate Limit Exceeded',
        description: 'Organization MedGroup exceeded API rate limits',
        severity: 'low',
        timestamp: '2024-01-18 12:30:15',
        resolved: true
    }
];

export const GetSecuritySettings = async (token: string): Promise<SecuritySetting[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!token) {
        throw new Error('Authentication required');
    }

    return mockSecuritySettings;
};

export const UpdateSecuritySetting = async (id: string, enabled: boolean, token: string): Promise<SecuritySetting> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!token) {
        throw new Error('Authentication required');
    }

    const settingIndex = mockSecuritySettings.findIndex(setting => setting.id === id);
    if (settingIndex === -1) {
        throw new Error('Security setting not found');
    }

    mockSecuritySettings[settingIndex].enabled = enabled;
    return mockSecuritySettings[settingIndex];
};

export const GetSecurityAlerts = async (token: string): Promise<SecurityAlert[]> => {
    await new Promise(resolve => setTimeout(resolve, 700));

    if (!token) {
        throw new Error('Authentication required');
    }

    return mockSecurityAlerts;
};

export const ResolveAlert = async (id: string, token: string): Promise<{ success: boolean }> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!token) {
        throw new Error('Authentication required');
    }

    const alertIndex = mockSecurityAlerts.findIndex(alert => alert.id === id);
    if (alertIndex !== -1) {
        mockSecurityAlerts[alertIndex].resolved = true;
    }

    return { success: true };
};

export const UpdateSessionSettings = async (timeout: number, token: string): Promise<{ success: boolean }> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Mock session timeout update
    return { success: true };
};

// System Health interfaces and functions
export interface SystemMetric {
    id: string;
    name: string;
    value: number;
    unit: string;
    status: 'healthy' | 'warning' | 'critical';
    trend: 'up' | 'down' | 'stable';
    description: string;
}

export interface ServiceStatus {
    id: string;
    name: string;
    status: 'online' | 'offline' | 'degraded';
    uptime: string;
    responseTime: number;
    lastChecked: string;
}

const mockSystemMetrics: SystemMetric[] = [
    {
        id: '1',
        name: 'CPU Usage',
        value: 65,
        unit: '%',
        status: 'healthy',
        trend: 'stable',
        description: 'Server CPU utilization'
    },
    {
        id: '2',
        name: 'Memory Usage',
        value: 78,
        unit: '%',
        status: 'warning',
        trend: 'up',
        description: 'RAM utilization across all servers'
    },
    {
        id: '3',
        name: 'Disk Space',
        value: 45,
        unit: '%',
        status: 'healthy',
        trend: 'stable',
        description: 'Storage utilization'
    },
    {
        id: '4',
        name: 'Active Users',
        value: 342,
        unit: 'users',
        status: 'healthy',
        trend: 'up',
        description: 'Currently logged in users'
    }
];

const mockServiceStatuses: ServiceStatus[] = [
    {
        id: '1',
        name: 'Availity API Gateway',
        status: 'online',
        uptime: '99.98%',
        responseTime: 145,
        lastChecked: '30 seconds ago'
    },
    {
        id: '2',
        name: 'Authentication Service',
        status: 'online',
        uptime: '99.95%',
        responseTime: 89,
        lastChecked: '1 minute ago'
    },
    {
        id: '3',
        name: 'Database Cluster',
        status: 'degraded',
        uptime: '99.85%',
        responseTime: 320,
        lastChecked: '2 minutes ago'
    },
    {
        id: '4',
        name: 'File Storage',
        status: 'online',
        uptime: '99.99%',
        responseTime: 67,
        lastChecked: '45 seconds ago'
    }
];

export const GetSystemMetrics = async (token: string): Promise<SystemMetric[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Simulate some metric variations
    const updatedMetrics = mockSystemMetrics.map(metric => ({
        ...metric,
        value: metric.unit === '%'
            ? Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 10))
            : metric.value + Math.floor((Math.random() - 0.5) * 20)
    }));

    return updatedMetrics;
};

export const GetServiceStatuses = async (token: string): Promise<ServiceStatus[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Simulate response time variations
    const updatedServices = mockServiceStatuses.map(service => ({
        ...service,
        responseTime: service.responseTime + Math.floor((Math.random() - 0.5) * 50),
        lastChecked: 'Just now'
    }));

    return updatedServices;
};

export const RefreshSystemHealth = async (token: string): Promise<{ metrics: SystemMetric[], services: ServiceStatus[] }> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!token) {
        throw new Error('Authentication required');
    }

    const metrics = await GetSystemMetrics(token);
    const services = await GetServiceStatuses(token);

    return { metrics, services };
};

export const GetServiceDetails = async (serviceId: string, token: string): Promise<ServiceStatus & { logs: string[] }> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    const service = mockServiceStatuses.find(s => s.id === serviceId);
    if (!service) {
        throw new Error('Service not found');
    }

    return {
        ...service,
        logs: [
            '2024-01-18 10:30:00 - Service started successfully',
            '2024-01-18 10:45:00 - Health check passed',
            '2024-01-18 11:00:00 - Performance metrics updated',
            '2024-01-18 11:15:00 - Connection pool optimized'
        ]
    };
};

// Batch Processing enhanced functions
export const GetBatchDetails = async (batchId: string, token: string): Promise<BatchJob & { patientRecords: any[] }> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    const batch = mockBatchJobs.find(b => b._id === batchId);
    if (!batch) {
        throw new Error('Batch not found');
    }

    // Generate mock patient records
    const patientRecords = Array.from({ length: Math.min(batch.entries, 50) }, (_, i) => ({
        id: `patient_${batchId}_${i + 1}`,
        name: `Patient ${i + 1}`,
        memberId: `MBR${String(i + 1).padStart(6, '0')}`,
        dob: new Date(1950 + Math.random() * 60, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
        eligibilityStatus: Math.random() > 0.3 ? 'Eligible' : 'Not Eligible',
        payer: ['Aetna', 'BCBS', 'Cigna', 'Humana', 'UnitedHealth'][Math.floor(Math.random() * 5)],
        processedAt: batch.isProcessed === 'Completed' ? new Date().toISOString() : null,
        isProcessed: i < batch.entriesProcessed
    }));

    return {
        ...batch,
        patientRecords
    };
};

export const ExportBatchData = async (batchId: string, format: 'csv' | 'pdf' | 'excel', token: string): Promise<{ success: boolean; downloadUrl: string }> => {
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!token) {
        throw new Error('Authentication required');
    }

    // Mock export functionality
    return {
        success: true,
        downloadUrl: `https://mock-export.com/batch_${batchId}.${format}`
    };
};

// Eligibility History interfaces and functions
export interface EligibilityRecord {
    id: string;
    patientName: string;
    memberId: string;
    dob: string;
    payer: string;
    status: 'Eligible' | 'Not Eligible' | 'Pending' | 'Error';
    checkDate: string;
    practice: string;
    effectiveDate?: string;
    terminationDate?: string;
    copayAmount?: number;
    deductibleRemaining?: number;
}

const generateEligibilityHistory = (): EligibilityRecord[] => {
    const payers = ['Aetna', 'Blue Cross Blue Shield', 'Cigna', 'Humana', 'UnitedHealthcare'];
    const practices = ['MedGroup Healthcare', 'City General Hospital', 'Rural Health Network', 'St. Mary\'s Hospital'];
    const statuses: Array<'Eligible' | 'Not Eligible' | 'Pending' | 'Error'> = ['Eligible', 'Not Eligible', 'Pending', 'Error'];

    return Array.from({ length: 100 }, (_, i) => ({
        id: `elig_${i + 1}`,
        patientName: `Patient ${i + 1}`,
        memberId: `MBR${String(i + 1).padStart(6, '0')}`,
        dob: new Date(1950 + Math.random() * 60, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
        payer: payers[Math.floor(Math.random() * payers.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        checkDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        practice: practices[Math.floor(Math.random() * practices.length)],
        effectiveDate: Math.random() > 0.3 ? new Date(2024, 0, 1).toISOString().split('T')[0] : undefined,
        terminationDate: Math.random() > 0.7 ? new Date(2024, 11, 31).toISOString().split('T')[0] : undefined,
        copayAmount: Math.random() > 0.5 ? Math.floor(Math.random() * 50) + 10 : undefined,
        deductibleRemaining: Math.random() > 0.4 ? Math.floor(Math.random() * 2000) + 500 : undefined
    }));
};

const mockEligibilityHistory = generateEligibilityHistory();

export const GetEligibilityHistory = async (token: string, filters?: { status?: string; payer?: string; practice?: string; dateRange?: { start: string; end: string } }): Promise<EligibilityRecord[]> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!token) {
        throw new Error('Authentication required');
    }

    let filteredRecords = [...mockEligibilityHistory];

    if (filters) {
        if (filters.status) {
            filteredRecords = filteredRecords.filter(record => record.status === filters.status);
        }
        if (filters.payer) {
            filteredRecords = filteredRecords.filter(record => record.payer === filters.payer);
        }
        if (filters.practice) {
            filteredRecords = filteredRecords.filter(record => record.practice === filters.practice);
        }
        if (filters.dateRange) {
            filteredRecords = filteredRecords.filter(record =>
                record.checkDate >= filters.dateRange!.start && record.checkDate <= filters.dateRange!.end
            );
        }
    }

    return filteredRecords.sort((a, b) => new Date(b.checkDate).getTime() - new Date(a.checkDate).getTime());
};

export const GetEligibilityDetails = async (eligibilityId: string, token: string): Promise<EligibilityRecord & { details: any }> => {
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!token) {
        throw new Error('Authentication required');
    }

    const record = mockEligibilityHistory.find(r => r.id === eligibilityId);
    if (!record) {
        throw new Error('Eligibility record not found');
    }

    return {
        ...record,
        details: {
            planType: 'PPO',
            groupNumber: 'GRP123456',
            subscriberName: record.patientName,
            relationship: 'Self',
            benefitSummary: {
                primaryCare: '$25 copay',
                specialist: '$45 copay',
                emergency: '$150 copay',
                inpatient: '20% coinsurance after deductible'
            }
        }
    };
};

export const ExportEligibilityData = async (format: 'csv' | 'pdf' | 'excel', filters?: any, token?: string): Promise<{ success: boolean; downloadUrl: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (!token) {
        throw new Error('Authentication required');
    }

    return {
        success: true,
        downloadUrl: `https://mock-export.com/eligibility_${Date.now()}.${format}`
    };
};