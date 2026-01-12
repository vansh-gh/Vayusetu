import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  Plane, 
  MapPin, 
  AlertTriangle, 
  Users, 
  Activity, 
  Eye, 
  Package,
  TrendingUp,
  Clock,
  CheckCircle,
  Bot,
  Brain,
  Mic,
  Radio
} from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";
import DroneSwarmCoordination from "@/components/features/DroneSwarmCoordination";
import AIDemandForecasting from "@/components/features/AIDemandForecasting";
import ARNavigation from "@/components/features/ARNavigation";
import VoiceSOSInterface from "@/components/features/VoiceSOSInterface";

interface GovernmentDashboardProps {
  userEmail: string;
  onLogout: () => void;
}

const GovernmentDashboard: React.FC<GovernmentDashboardProps> = ({ userEmail, onLogout }) => {
  const [activeDrones, setActiveDrones] = useState(12);
  const [activeEmergencies, setActiveEmergencies] = useState(3);

  const emergencyAlerts = [
    {
      id: "E001",
      location: "Bhubaneswar District",
      type: "Medical Emergency",
      severity: "High",
      time: "2 mins ago",
      assignedDrone: "VYS-DR-001",
      status: "En Route"
    },
    {
      id: "E002", 
      location: "Cuttack Coastal Area",
      type: "Flood Rescue",
      severity: "Critical",
      time: "5 mins ago",
      assignedDrone: "VYS-DR-003",
      status: "On Site"
    },
    {
      id: "E003",
      location: "Puri Temple Area",
      type: "Crowd Management", 
      severity: "Medium",
      time: "12 mins ago",
      assignedDrone: "VYS-DR-007",
      status: "Completed"
    }
  ];

  const droneFleet = [
    { id: "VYS-DR-001", status: "En Route", location: "Bhubaneswar", battery: 85, mission: "Medical Supply" },
    { id: "VYS-DR-002", status: "Available", location: "Base Station", battery: 100, mission: "Standby" },
    { id: "VYS-DR-003", status: "Active", location: "Cuttack", battery: 67, mission: "Flood Rescue" },
    { id: "VYS-DR-004", status: "Maintenance", location: "Repair Bay", battery: 0, mission: "Routine Check" },
    { id: "VYS-DR-005", status: "Available", location: "Base Station", battery: 95, mission: "Standby" }
  ];

  const stats = [
    { title: "Active Drones", value: activeDrones, icon: Plane, color: "text-bay-blue" },
    { title: "Emergency Alerts", value: activeEmergencies, icon: AlertTriangle, color: "text-emergency" },
    { title: "People Rescued", value: 47, icon: Users, color: "text-safety" },
    { title: "Missions Today", value: 18, icon: Activity, color: "text-odisha-orange" }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "critical": return "destructive";
      case "high": return "secondary";
      case "medium": return "outline";
      case "completed": return "secondary";
      case "en route": return "secondary";
      case "on site": return "destructive";
      default: return "secondary";
    }
  };

  const getDroneStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "text-safety";
      case "en route": return "text-bay-blue";
      case "available": return "text-safety";
      case "maintenance": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-odisha-orange to-bay-blue bg-clip-text text-transparent">
              Vayusetu Control Center
            </h1>
            <Badge variant="secondary">Government Access</Badge>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{userEmail}</span>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="emergencies">Emergencies</TabsTrigger>
            <TabsTrigger value="drones">Drone Fleet</TabsTrigger>
            <TabsTrigger value="swarm">Swarm Control</TabsTrigger>
            <TabsTrigger value="ai-forecast">AI Forecast</TabsTrigger>
            <TabsTrigger value="next-gen">Next-Gen</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Odisha Map Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Odisha Disaster Relief Map
                </CardTitle>
                <CardDescription>Real-time drone positions and emergency zones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">Interactive Odisha Map</p>
                    <p className="text-sm text-muted-foreground">Drone positions • Emergency zones • Safe areas</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4">
              <button className={vayusetuButtonVariants({ variant: "emergency", size: "lg" })}>
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency Dispatch
              </button>
              <button className={vayusetuButtonVariants({ variant: "role-government", size: "lg" })}>
                <Plane className="w-4 h-4 mr-2" />
                Deploy Drone
              </button>
              <button className={vayusetuButtonVariants({ variant: "success", size: "lg" })}>
                <Eye className="w-4 h-4 mr-2" />
                Live Monitoring
              </button>
            </div>
          </TabsContent>

          <TabsContent value="emergencies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Emergency Alerts</CardTitle>
                <CardDescription>Current emergency situations requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{alert.id}</Badge>
                          <Badge variant={getStatusColor(alert.severity)}>{alert.severity}</Badge>
                          <Badge variant={getStatusColor(alert.status)}>{alert.status}</Badge>
                        </div>
                        <h4 className="font-medium">{alert.type}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {alert.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Plane className="w-3 h-3" />
                            {alert.assignedDrone}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="drones" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Drone Fleet Status</CardTitle>
                <CardDescription>Real-time status of all deployed drones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {droneFleet.map((drone) => (
                    <div key={drone.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{drone.id}</h4>
                          <Badge variant="outline" className={getDroneStatusColor(drone.status)}>
                            {drone.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {drone.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Activity className="w-3 h-3" />
                            Battery: {drone.battery}%
                          </span>
                          <span className="flex items-center gap-1">
                            <Package className="w-3 h-3" />
                            {drone.mission}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Track
                        </Button>
                        <Button variant="outline" size="sm">
                          Control
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="swarm" className="space-y-6">
            <DroneSwarmCoordination />
          </TabsContent>

          <TabsContent value="ai-forecast" className="space-y-6">
            <AIDemandForecasting />
          </TabsContent>

          <TabsContent value="next-gen" className="space-y-6">
            <div className="grid gap-6">
              {/* AR Navigation */}
              <ARNavigation />
              
              {/* Voice SOS Interface */}
              <VoiceSOSInterface />

              {/* Offline Mesh Network */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="w-6 h-6 text-bay-blue" />
                    Offline Mesh Network
                  </CardTitle>
                  <CardDescription>Drones as mobile communication towers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="bg-muted/30">
                      <CardContent className="pt-4">
                        <div className="text-center space-y-2">
                          <h4 className="font-medium">Network Coverage</h4>
                          <p className="text-2xl font-bold text-bay-blue">89.3%</p>
                          <p className="text-xs text-muted-foreground">of affected areas</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/30">
                      <CardContent className="pt-4">
                        <div className="text-center space-y-2">
                          <h4 className="font-medium">Active Nodes</h4>
                          <p className="text-2xl font-bold text-safety">24</p>
                          <p className="text-xs text-muted-foreground">drone relay points</p>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/30">
                      <CardContent className="pt-4">
                        <div className="text-center space-y-2">
                          <h4 className="font-medium">Data Transfer</h4>
                          <p className="text-2xl font-bold text-odisha-orange">1.2TB</p>
                          <p className="text-xs text-muted-foreground">emergency data relayed</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="flex gap-2">
                    <button className={vayusetuButtonVariants({ variant: "role-government" })}>
                      <Radio className="w-4 h-4 mr-2" />
                      Expand Network
                    </button>
                    <Button variant="outline">View Network Map</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Response Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Average Response Time</span>
                      <span className="font-medium">3.2 minutes</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-safety h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Mission Success Rate</span>
                      <span className="font-medium">94.2%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-bay-blue h-2 rounded-full w-11/12"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Drone Utilization</span>
                      <span className="font-medium">78.5%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-odisha-orange h-2 rounded-full w-4/5"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Today's Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-safety rounded-full"></div>
                    <span className="text-sm">47 people rescued from flood zones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-bay-blue rounded-full"></div>
                    <span className="text-sm">128 medical supplies delivered</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-odisha-orange rounded-full"></div>
                    <span className="text-sm">15 drone missions completed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emergency rounded-full"></div>
                    <span className="text-sm">3 critical alerts resolved</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default GovernmentDashboard;