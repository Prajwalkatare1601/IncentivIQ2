import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { 
  Shield, 
  FileText, 
  Clock, 
  User, 
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  Eye,
  Activity,
  Settings,
  Database,
  Target,
  MapPin
} from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";

const ACTION_COLORS = {
  create: "bg-[#9FE870]/20 text-[#9FE870]",
  update: "bg-[#FFEB69]/20 text-[#FFEB69]",
  delete: "bg-[#FF4F59]/20 text-[#FF4F59]",
  approve: "bg-[#9FE870]/20 text-[#9FE870]",
  reject: "bg-[#FF4F59]/20 text-[#FF4F59]",
  post: "bg-[#9FE870]/20 text-[#9FE870]",
  patch: "bg-[#FFEB69]/20 text-[#FFEB69]"
};

const ENTITY_ICONS = {
  "compensation-plans": Shield,
  "quotas": Target,
  "simulations": Activity,
  "business-rules": Settings,
  "sales-journey": MapPin,
  "unknown": Database
};

export default function Governance() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [selectedEntityType, setSelectedEntityType] = useState<string>("");
  const [selectedEntityId, setSelectedEntityId] = useState<string>("");

  // Fetch audit logs
  const { data: auditLogs, isLoading: auditLoading } = useQuery({
    queryKey: ["/api/audit-logs", selectedEntityType, selectedEntityId],
    enabled: isAuthenticated,
  });

  // Fetch business rules
  const { data: businessRules, isLoading: rulesLoading } = useQuery({
    queryKey: ["/api/business-rules"],
    enabled: isAuthenticated,
  });

  const getActionColor = (action: string) => {
    return ACTION_COLORS[action as keyof typeof ACTION_COLORS] || "bg-[#C8C8C8]/20 text-[#C8C8C8]";
  };

  const getEntityIcon = (entityType: string) => {
    const IconComponent = ENTITY_ICONS[entityType as keyof typeof ENTITY_ICONS] || ENTITY_ICONS.unknown;
    return IconComponent;
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "MMM dd, yyyy 'at' HH:mm");
    } catch {
      return dateString;
    }
  };

  const getComplianceStatus = (rules: any[]) => {
    const activeRules = rules?.filter(rule => rule.isActive) || [];
    const totalRules = rules?.length || 0;
    
    if (totalRules === 0) return { status: "No Rules", color: "text-[#C8C8C8]" };
    if (activeRules.length === totalRules) return { status: "Compliant", color: "text-[#9FE870]" };
    if (activeRules.length > totalRules * 0.7) return { status: "Mostly Compliant", color: "text-[#FFEB69]" };
    return { status: "Non-Compliant", color: "text-[#FF4F59]" };
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#0E0F0C] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E0F0C]">
      {/* Header */}
      <header className="border-b border-[#C8C8C8]/20 bg-[#0E0F0C]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-[#C8C8C8] hover:text-white mr-4">
                  <ArrowLeft size={16} className="mr-2" />
                  Back
                </Button>
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-[#FF4F59] to-[#FF4F59]/80 rounded-lg flex items-center justify-center mr-3">
                <Shield className="text-white" size={16} />
              </div>
              <h1 className="text-xl font-bold text-white">Governance & Compliance</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white text-sm font-medium">
                  {user.firstName || user.email}
                </p>
                <p className="text-[#FF4F59] text-xs">Compliance Officer</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Governance & Compliance Dashboard
          </h2>
          <p className="text-[#C8C8C8]">
            Monitor system activities, track compliance status, and maintain audit trails for regulatory requirements.
          </p>
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#C8C8C8] text-sm">Total Audit Logs</p>
                  <p className="text-white text-2xl font-bold">
                    {auditLogs?.length || 0}
                  </p>
                </div>
                <FileText className="text-[#9FE870]" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#C8C8C8] text-sm">Active Rules</p>
                  <p className="text-white text-2xl font-bold">
                    {businessRules?.filter((rule: any) => rule.isActive)?.length || 0}
                  </p>
                </div>
                <Settings className="text-[#FFEB69]" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#C8C8C8] text-sm">Compliance Status</p>
                  <p className={`text-xl font-bold ${getComplianceStatus(businessRules).color}`}>
                    {getComplianceStatus(businessRules).status}
                  </p>
                </div>
                <Shield className="text-[#FF4F59]" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-[#C8C8C8]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#C8C8C8] text-sm">Recent Activity</p>
                  <p className="text-white text-2xl font-bold">
                    {auditLogs?.filter((log: any) => {
                      const logDate = new Date(log.createdAt);
                      const yesterday = new Date();
                      yesterday.setDate(yesterday.getDate() - 1);
                      return logDate > yesterday;
                    })?.length || 0}
                  </p>
                </div>
                <Activity className="text-[#9FE870]" size={32} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="audit-trail" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white/5 border-[#C8C8C8]/20">
            <TabsTrigger value="audit-trail" className="text-[#C8C8C8] data-[state=active]:text-white">
              Audit Trail
            </TabsTrigger>
            <TabsTrigger value="business-rules" className="text-[#C8C8C8] data-[state=active]:text-white">
              Business Rules
            </TabsTrigger>
            <TabsTrigger value="compliance" className="text-[#C8C8C8] data-[state=active]:text-white">
              Compliance
            </TabsTrigger>
          </TabsList>

          {/* Audit Trail Tab */}
          <TabsContent value="audit-trail" className="space-y-6">
            <Card className="bg-white/5 border-[#C8C8C8]/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="mr-2 text-[#9FE870]" size={20} />
                  System Audit Trail
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label className="text-white text-sm font-medium mb-2 block">Entity Type</Label>
                    <Input
                      value={selectedEntityType}
                      onChange={(e) => setSelectedEntityType(e.target.value)}
                      className="bg-white/10 border-[#C8C8C8]/20 text-white"
                      placeholder="e.g., compensation-plans, quotas"
                    />
                  </div>
                  <div>
                    <Label className="text-white text-sm font-medium mb-2 block">Entity ID</Label>
                    <Input
                      value={selectedEntityId}
                      onChange={(e) => setSelectedEntityId(e.target.value)}
                      className="bg-white/10 border-[#C8C8C8]/20 text-white"
                      placeholder="Specific record ID"
                    />
                  </div>
                </div>

                {/* Audit Log Entries */}
                {auditLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : auditLogs?.length > 0 ? (
                  <div className="space-y-4">
                    {auditLogs.map((log: any) => {
                      const IconComponent = getEntityIcon(log.entityType);
                      return (
                        <div key={log.id} className="flex items-start p-4 bg-white/5 rounded-lg">
                          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <IconComponent className="text-[#C8C8C8]" size={16} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <Badge className={getActionColor(log.action)}>
                                  {log.action.toUpperCase()}
                                </Badge>
                                <span className="text-white font-medium">
                                  {log.entityType}
                                </span>
                                <span className="text-[#C8C8C8] text-sm">
                                  ID: {log.entityId}
                                </span>
                              </div>
                              <span className="text-[#C8C8C8] text-sm">
                                {formatDate(log.createdAt)}
                              </span>
                            </div>
                            
                            <div className="flex items-center mb-2">
                              <User className="text-[#C8C8C8] mr-2" size={14} />
                              <span className="text-[#C8C8C8] text-sm">
                                User: {log.userId}
                              </span>
                            </div>
                            
                            {log.reason && (
                              <p className="text-[#C8C8C8] text-sm mb-2">
                                Reason: {log.reason}
                              </p>
                            )}
                            
                            <div className="flex items-center text-xs text-[#C8C8C8] space-x-4">
                              <span>IP: {log.ipAddress || 'N/A'}</span>
                              <span>Agent: {log.userAgent ? log.userAgent.substring(0, 50) + '...' : 'N/A'}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-[#C8C8C8]">
                    <FileText size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No audit logs found</p>
                    <p className="text-sm mt-1">System activities will appear here as they occur</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Rules Tab */}
          <TabsContent value="business-rules" className="space-y-6">
            <Card className="bg-white/5 border-[#C8C8C8]/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="mr-2 text-[#FFEB69]" size={20} />
                  Business Rules Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                {rulesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : businessRules?.length > 0 ? (
                  <div className="space-y-4">
                    {businessRules.map((rule: any) => (
                      <div key={rule.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full mr-4 ${
                            rule.isActive ? 'bg-[#9FE870]' : 'bg-[#C8C8C8]'
                          }`} />
                          <div>
                            <h4 className="text-white font-medium">{rule.ruleName}</h4>
                            <p className="text-[#C8C8C8] text-sm">
                              Type: {rule.ruleType} | Priority: {rule.priority}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <Badge className={`${
                            rule.ruleType === 'eligibility' ? 'bg-[#9FE870]/20 text-[#9FE870]' :
                            rule.ruleType === 'calculation' ? 'bg-[#FFEB69]/20 text-[#FFEB69]' :
                            rule.ruleType === 'approval' ? 'bg-[#FF4F59]/20 text-[#FF4F59]' :
                            'bg-[#C8C8C8]/20 text-[#C8C8C8]'
                          }`}>
                            {rule.ruleType}
                          </Badge>
                          <Badge className={rule.isActive ? 'bg-[#9FE870]/20 text-[#9FE870]' : 'bg-[#C8C8C8]/20 text-[#C8C8C8]'}>
                            {rule.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-[#C8C8C8]">
                    <Settings size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No business rules configured</p>
                    <p className="text-sm mt-1">Business rules will help automate compliance and approval processes</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" className="space-y-6">
            <Card className="bg-white/5 border-[#C8C8C8]/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Shield className="mr-2 text-[#FF4F59]" size={20} />
                  Compliance Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Compliance Status */}
                  <div className="bg-white/5 p-6 rounded-lg">
                    <h3 className="text-white font-medium mb-4">Overall Compliance Status</h3>
                    <div className="text-center">
                      <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center mx-auto mb-4 ${
                        getComplianceStatus(businessRules).status === 'Compliant' ? 'border-[#9FE870] bg-[#9FE870]/20' :
                        getComplianceStatus(businessRules).status === 'Mostly Compliant' ? 'border-[#FFEB69] bg-[#FFEB69]/20' :
                        'border-[#FF4F59] bg-[#FF4F59]/20'
                      }`}>
                        {getComplianceStatus(businessRules).status === 'Compliant' ? (
                          <CheckCircle className="text-[#9FE870]" size={32} />
                        ) : (
                          <AlertTriangle className="text-[#FF4F59]" size={32} />
                        )}
                      </div>
                      <p className={`text-xl font-bold ${getComplianceStatus(businessRules).color}`}>
                        {getComplianceStatus(businessRules).status}
                      </p>
                    </div>
                  </div>

                  {/* Compliance Metrics */}
                  <div className="bg-white/5 p-6 rounded-lg">
                    <h3 className="text-white font-medium mb-4">Key Metrics</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Active Rules</span>
                        <span className="text-[#9FE870] font-semibold">
                          {businessRules?.filter((rule: any) => rule.isActive)?.length || 0}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Total Rules</span>
                        <span className="text-white font-semibold">
                          {businessRules?.length || 0}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[#C8C8C8] text-sm">Audit Logs (24h)</span>
                        <span className="text-[#FFEB69] font-semibold">
                          {auditLogs?.filter((log: any) => {
                            const logDate = new Date(log.createdAt);
                            const yesterday = new Date();
                            yesterday.setDate(yesterday.getDate() - 1);
                            return logDate > yesterday;
                          })?.length || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white/5 p-6 rounded-lg mt-6">
                  <h3 className="text-white font-medium mb-4">Recent Compliance Activities</h3>
                  <div className="space-y-3">
                    {auditLogs?.slice(0, 5).map((log: any) => (
                      <div key={log.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center">
                          <Clock className="text-[#C8C8C8] mr-2" size={14} />
                          <span className="text-[#C8C8C8]">
                            {log.action} on {log.entityType}
                          </span>
                        </div>
                        <span className="text-[#C8C8C8]">
                          {formatDate(log.createdAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}