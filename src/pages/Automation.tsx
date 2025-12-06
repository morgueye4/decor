import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Zap, Plus, Play, Pause, Trash2, Clock, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const triggers = [
  { id: "app_deployed", label: "App Successfully Deployed", category: "Deployment" },
  { id: "app_failed", label: "App Deployment Failed", category: "Deployment" },
  { id: "backup_completed", label: "Backup Completed", category: "Backup" },
  { id: "high_cpu", label: "High CPU Usage", category: "Monitoring" },
  { id: "low_disk", label: "Low Disk Space", category: "Monitoring" },
  { id: "ssl_expiry", label: "SSL Certificate Expiring", category: "Security" },
];

const actions = [
  { id: "send_email", label: "Send Email Notification", category: "Notification" },
  { id: "send_slack", label: "Send Slack Message", category: "Notification" },
  { id: "webhook", label: "Call Webhook", category: "Integration" },
  { id: "restart_app", label: "Restart Application", category: "Management" },
  { id: "scale_up", label: "Scale Up Resources", category: "Management" },
  { id: "create_backup", label: "Create Backup", category: "Backup" },
];

const templates = [
  {
    id: "backup_notify",
    name: "Backup Notifications",
    description: "Get notified when backups complete or fail",
    trigger: "backup_completed",
    action: "send_email",
    popular: true
  },
  {
    id: "deployment_slack",
    name: "Deployment to Slack",
    description: "Send deployment status to your Slack channel",
    trigger: "app_deployed",
    action: "send_slack",
    popular: true
  },
  {
    id: "auto_restart",
    name: "Auto Restart on Failure",
    description: "Automatically restart apps when they fail",
    trigger: "app_failed",
    action: "restart_app",
    popular: false
  },
  {
    id: "resource_scaling",
    name: "Auto Scale Resources",
    description: "Scale up when CPU usage is high",
    trigger: "high_cpu",
    action: "scale_up",
    popular: false
  },
  {
    id: "ssl_monitoring",
    name: "SSL Certificate Monitor",
    description: "Get alerts before SSL certificates expire",
    trigger: "ssl_expiry",
    action: "send_email",
    popular: true
  },
  {
    id: "disk_cleanup",
    name: "Disk Space Management",
    description: "Auto backup and cleanup when disk is low",
    trigger: "low_disk",
    action: "create_backup",
    popular: false
  }
];

const activeAutomations = [
  {
    id: "auto1",
    name: "Backup Notifications",
    trigger: "backup_completed",
    action: "send_email",
    status: "active",
    lastRun: "2 hours ago",
    runs: 12
  },
  {
    id: "auto2",
    name: "Deployment to Slack",
    trigger: "app_deployed",
    action: "send_slack",
    status: "paused",
    lastRun: "1 day ago",
    runs: 5
  }
];

export default function Automation() {
  const [selectedTrigger, setSelectedTrigger] = useState("");
  const [selectedAction, setSelectedAction] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const navigate = useNavigate();

  const getTriggerLabel = (id: string) => triggers.find(t => t.id === id)?.label || id;
  const getActionLabel = (id: string) => actions.find(a => a.id === id)?.label || id;

  const handleCreateFromTemplate = (template: any) => {
    setSelectedTrigger(template.trigger);
    setSelectedAction(template.action);
    setShowCreateForm(true);
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TODO: Implement automation features later - Coming Soon Notice */}
        <div className="mb-8 p-6 bg-gradient-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center gap-3">
            <Zap className="h-8 w-8 text-primary" />
            <div>
              <h2 className="text-xl font-bold text-primary">Coming Soon: Automation Features</h2>
              <p className="text-sm text-muted-foreground mt-1">
                We're working on bringing you powerful automation capabilities. Stay tuned!
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Automation</h1>
              <p className="text-muted-foreground">Automate your workflow with smart triggers and actions</p>
            </div>
            <Button onClick={() => setShowCreateForm(!showCreateForm)} variant="gradient">
              <Plus className="h-4 w-4 mr-2" />
              Create Automation
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Active Automations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Active Automations
                </CardTitle>
              </CardHeader>
              <CardContent>
                {activeAutomations.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Zap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No automations created yet</p>
                    <p className="text-sm">Create your first automation to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activeAutomations.map((automation) => (
                      <div key={automation.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium">{automation.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            When <span className="font-medium">{getTriggerLabel(automation.trigger)}</span> → 
                            <span className="font-medium"> {getActionLabel(automation.action)}</span>
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Last run: {automation.lastRun}
                            </span>
                            <span>{automation.runs} runs</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={automation.status === "active" ? "success" : "secondary"}>
                            {automation.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            {automation.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Create Automation Form */}
            {showCreateForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Create New Automation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">When this happens (Trigger)</label>
                      <Select value={selectedTrigger} onValueChange={setSelectedTrigger}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a trigger" />
                        </SelectTrigger>
                        <SelectContent>
                          {triggers.map((trigger) => (
                            <SelectItem key={trigger.id} value={trigger.id}>
                              <div>
                                <div className="font-medium">{trigger.label}</div>
                                <div className="text-xs text-muted-foreground">{trigger.category}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Do this (Action)</label>
                      <Select value={selectedAction} onValueChange={setSelectedAction}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an action" />
                        </SelectTrigger>
                        <SelectContent>
                          {actions.map((action) => (
                            <SelectItem key={action.id} value={action.id}>
                              <div>
                                <div className="font-medium">{action.label}</div>
                                <div className="text-xs text-muted-foreground">{action.category}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  {selectedTrigger && selectedAction && (
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>When <strong>{getTriggerLabel(selectedTrigger)}</strong> happens, <strong>{getActionLabel(selectedAction)}</strong></span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="gradient" 
                      disabled={!selectedTrigger || !selectedAction}
                    >
                      Create Automation
                    </Button>
                    <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar with Templates */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Templates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {templates.map((template) => (
                  <div 
                    key={template.id} 
                    className="p-3 border rounded-lg hover:shadow-sm transition-shadow cursor-pointer"
                    onClick={() => handleCreateFromTemplate(template)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{template.name}</h4>
                      {template.popular && <Badge variant="secondary" className="text-xs">Popular</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{template.description}</p>
                    <div className="text-xs text-muted-foreground">
                      {getTriggerLabel(template.trigger)} → {getActionLabel(template.action)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}