import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation, Camera, Compass, MapPin, Users, Target, Smartphone, Eye } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";

interface ARNavigationProps {
  onARActivate?: (arData: any) => void;
}

const ARNavigation: React.FC<ARNavigationProps> = ({ onARActivate }) => {
  const [arSessions, setARSessions] = useState([
    {
      id: "AR-001",
      team: "Rescue Team Alpha",
      location: "Puri Beach Sector 7",
      droneId: "VYS-DR-003",
      status: "Active",
      markers: 12,
      waypoints: 8,
      sessionTime: "00:23:45"
    },
    {
      id: "AR-002",
      team: "Medical Response Unit",
      location: "Bhubaneswar Central",
      droneId: "VYS-DR-007",
      status: "Standby",
      markers: 6,
      waypoints: 4,
      sessionTime: "00:00:00"
    }
  ]);

  const arFeatures = [
    {
      icon: Target,
      title: "Drone Landing Markers",
      description: "AR markers for precise drone landing zones",
      status: "Active"
    },
    {
      icon: MapPin,
      title: "Resource Collection Points",
      description: "Visual indicators for supply pickup locations",
      status: "Active"
    },
    {
      icon: Navigation,
      title: "Route Optimization",
      description: "Real-time path guidance with obstacle detection",
      status: "Active"
    },
    {
      icon: Users,
      title: "Team Coordination",
      description: "Shared AR workspace for multi-team operations",
      status: "Ready"
    }
  ];

  const quickARActions = [
    {
      title: "Deploy Landing Marker",
      description: "Mark safe drone landing zone",
      icon: Target,
      action: "deploy_marker"
    },
    {
      title: "Start Navigation",
      description: "Begin AR-guided rescue route",
      icon: Navigation,
      action: "start_navigation"
    },
    {
      title: "Scan Environment",
      description: "AI-powered obstacle and hazard detection",
      icon: Camera,
      action: "scan_environment"
    },
    {
      title: "Call Drone",
      description: "Request drone to current AR location",
      icon: Smartphone,
      action: "call_drone"
    }
  ];

  const handleARAction = (action: string) => {
    onARActivate?.({ action, timestamp: new Date(), location: 'current' });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "default";
      case "standby": return "outline";
      case "ready": return "secondary";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-safety" />
            AR Navigation for Ground Teams
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Active AR Sessions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Active AR Sessions</h3>
            <div className="grid gap-4">
              {arSessions.map((session) => (
                <Card key={session.id} className="border-l-4 border-l-safety">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{session.team}</h4>
                          <Badge variant={getStatusColor(session.status)}>{session.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{session.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Session: {session.sessionTime}</p>
                        <p className="text-xs text-muted-foreground">Drone: {session.droneId}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">AR Markers</p>
                        <div className="flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          <span className="text-sm font-medium">{session.markers}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Waypoints</p>
                        <div className="flex items-center gap-1">
                          <Navigation className="w-3 h-3" />
                          <span className="text-sm font-medium">{session.waypoints}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Location</p>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="text-sm">GPS Lock</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Join Session</Button>
                      <Button variant="outline" size="sm">View AR Feed</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* AR Features */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">AR Capabilities</h3>
            <div className="grid grid-cols-2 gap-4">
              {arFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="bg-muted/30">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-safety/20 rounded-lg">
                          <Icon className="w-4 h-4 text-safety" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-sm">{feature.title}</h4>
                            <Badge variant={getStatusColor(feature.status)} className="text-xs">
                              {feature.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Quick AR Actions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick AR Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickARActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Card 
                    key={index} 
                    className="cursor-pointer hover:shadow-md transition-all duration-200 bg-gradient-to-br from-safety/5 to-transparent"
                    onClick={() => handleARAction(action.action)}
                  >
                    <CardContent className="pt-4">
                      <div className="text-center space-y-2">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto bg-safety/20 rounded-full">
                          <Icon className="w-6 h-6 text-safety" />
                        </div>
                        <h4 className="font-medium text-sm">{action.title}</h4>
                        <p className="text-xs text-muted-foreground">{action.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* AR Device Connection */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">Connect AR Device</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect mobile device or AR glasses for enhanced navigation
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Mobile AR
                  </Button>
                  <button className={vayusetuButtonVariants({ variant: "success" })}>
                    <Camera className="w-4 h-4 mr-2" />
                    Start AR
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default ARNavigation;