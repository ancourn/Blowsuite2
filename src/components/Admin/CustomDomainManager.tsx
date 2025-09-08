import React, { useState } from 'react';
import { Globe, Plus, Check, X, AlertTriangle, Copy, ExternalLink } from 'lucide-react';

interface CustomDomain {
  id: string;
  domain: string;
  status: 'pending' | 'verified' | 'failed';
  sslStatus: 'pending' | 'active' | 'failed';
  createdAt: string;
  verificationMethod: 'dns' | 'file';
  dnsRecords?: DNSRecord[];
}

interface DNSRecord {
  type: string;
  name: string;
  value: string;
  ttl: number;
}

const CustomDomainManager: React.FC = () => {
  const [domains, setDomains] = useState<CustomDomain[]>([
    {
      id: '1',
      domain: 'workspace.acme.com',
      status: 'verified',
      sslStatus: 'active',
      createdAt: '2024-01-15',
      verificationMethod: 'dns',
      dnsRecords: [
        { type: 'CNAME', name: 'workspace', value: 'acme.worksuite.com', ttl: 300 },
        { type: 'TXT', name: '_worksuite-verification', value: 'worksuite-verification=abc123def456', ttl: 300 }
      ]
    },
    {
      id: '2',
      domain: 'suite.techstart.io',
      status: 'pending',
      sslStatus: 'pending',
      createdAt: '2024-01-16',
      verificationMethod: 'dns',
      dnsRecords: [
        { type: 'CNAME', name: 'suite', value: 'techstart.worksuite.com', ttl: 300 },
        { type: 'TXT', name: '_worksuite-verification', value: 'worksuite-verification=xyz789ghi012', ttl: 300 }
      ]
    }
  ]);

  const [showAddDomain, setShowAddDomain] = useState(false);
  const [newDomain, setNewDomain] = useState('');
  const [verificationMethod, setVerificationMethod] = useState<'dns' | 'file'>('dns');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
      case 'active':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
      case 'active':
        return <Check className="w-4 h-4" />;
      case 'pending':
        return <AlertTriangle className="w-4 h-4" />;
      case 'failed':
        return <X className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const handleAddDomain = () => {
    if (!newDomain) return;

    const domain: CustomDomain = {
      id: Date.now().toString(),
      domain: newDomain,
      status: 'pending',
      sslStatus: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      verificationMethod,
      dnsRecords: [
        { type: 'CNAME', name: newDomain.split('.')[0], value: `${newDomain.replace(/\./g, '-')}.worksuite.com`, ttl: 300 },
        { type: 'TXT', name: '_worksuite-verification', value: `worksuite-verification=${Math.random().toString(36).substring(2, 15)}`, ttl: 300 }
      ]
    };

    setDomains([...domains, domain]);
    setNewDomain('');
    setShowAddDomain(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const verifyDomain = (domainId: string) => {
    setDomains(domains.map(domain => 
      domain.id === domainId 
        ? { ...domain, status: 'verified', sslStatus: 'active' }
        : domain
    ));
  };

  const removeDomain = (domainId: string) => {
    setDomains(domains.filter(domain => domain.id !== domainId));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Custom Domains</h2>
          <p className="text-gray-600">Configure custom domains for your workspace</p>
        </div>
        <button
          onClick={() => setShowAddDomain(true)}
          className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Domain</span>
        </button>
      </div>

      {/* Current Domains */}
      <div className="space-y-4">
        {domains.map((domain) => (
          <div key={domain.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Globe className="w-6 h-6 text-blue-500" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{domain.domain}</h3>
                  <p className="text-sm text-gray-500">Added on {domain.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(domain.status)}`}>
                  {getStatusIcon(domain.status)}
                  <span>{domain.status}</span>
                </span>
                <button
                  onClick={() => removeDomain(domain.id)}
                  className="p-1 text-red-600 hover:bg-red-50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">Domain Status</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Verification:</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(domain.status)}`}>
                      {getStatusIcon(domain.status)}
                      <span>{domain.status}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">SSL Certificate:</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(domain.sslStatus)}`}>
                      {getStatusIcon(domain.sslStatus)}
                      <span>{domain.sslStatus}</span>
                    </span>
                  </div>
                </div>
                {domain.status === 'pending' && (
                  <button
                    onClick={() => verifyDomain(domain.id)}
                    className="mt-3 w-full bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
                  >
                    Verify Domain
                  </button>
                )}
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-2">DNS Configuration</h4>
                <div className="space-y-3">
                  {domain.dnsRecords?.map((record, index) => (
                    <div key={index} className="bg-gray-50 rounded p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-500">{record.type} Record</span>
                        <button
                          onClick={() => copyToClipboard(record.value)}
                          className="text-blue-500 hover:text-blue-600"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">Name:</span>
                          <span className="font-mono">{record.name}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">Value:</span>
                          <span className="font-mono truncate max-w-48">{record.value}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-600">TTL:</span>
                          <span className="font-mono">{record.ttl}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {domain.status === 'verified' && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-800">
                    Domain verified! Your workspace is now accessible at{' '}
                    <a
                      href={`https://${domain.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline inline-flex items-center space-x-1"
                    >
                      <span>{domain.domain}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Domain Modal */}
      {showAddDomain && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Add Custom Domain</h3>
                <button
                  onClick={() => setShowAddDomain(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Domain Name
                </label>
                <input
                  type="text"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  placeholder="workspace.yourcompany.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Enter the full domain name you want to use for your workspace
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Method
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="verification"
                      value="dns"
                      checked={verificationMethod === 'dns'}
                      onChange={(e) => setVerificationMethod(e.target.value as 'dns' | 'file')}
                      className="mr-2"
                    />
                    <span className="text-sm">DNS Record (Recommended)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="verification"
                      value="file"
                      checked={verificationMethod === 'file'}
                      onChange={(e) => setVerificationMethod(e.target.value as 'dns' | 'file')}
                      className="mr-2"
                    />
                    <span className="text-sm">File Upload</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-2">
              <button
                onClick={() => setShowAddDomain(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDomain}
                disabled={!newDomain}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Domain
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Need Help?</h3>
        <p className="text-blue-800 mb-4">
          Setting up a custom domain requires DNS configuration. Here's what you need to do:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-blue-800">
          <li>Add the CNAME record to point your domain to WorkSuite</li>
          <li>Add the TXT record for domain verification</li>
          <li>Wait for DNS propagation (usually 5-30 minutes)</li>
          <li>Click "Verify Domain" to complete the setup</li>
        </ol>
        <p className="text-blue-800 mt-4">
          Contact support if you need assistance with DNS configuration.
        </p>
      </div>
    </div>
  );
};

export default CustomDomainManager;