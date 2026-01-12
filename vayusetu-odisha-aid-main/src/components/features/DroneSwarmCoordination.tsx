import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Bot, MapPin, Zap, Users, Radio, AlertTriangle } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";

interface DroneSwarmProps {
  onSwarmDeploy?: (swarmData: any) => void;
}

const DroneSwarmCoordination: React.FC<DroneSwarmProps> = ({ onSwarmDeploy }) => {
  const [activeSwarms, setActiveSwarms] = useState([
    {
      id: "SWM-001",
      name: "Coastal Rescue Swarm",
      droneCount: 8,
      coverage: "15.2 km²",
      status: "Active",
      mission: "Search & Rescue",
      efficiency: 94,
      location: "Puri Coast",
      coordination: "AI-Optimized"
    },
    {
      id: "SWM-002", 
      name: "Supply Drop Fleet",
      droneCount: 12,
      coverage: "28.7 km²",
      status: "Deploying",
      mission: "Resource Delivery",
      efficiency: 87,
      location: "Bhubaneswar Urban",
      coordination: "Human-AI Hybrid"
    },
    {
      id: "SWM-003",
      name: "Communication Network",
      droneCount: 6,
      coverage: "45.1 km²", 
      status: "Standby",
      mission: "Network Extension",
      efficiency: 96,
      location: "Rural Odisha",
      coordination: "Mesh Network"
    }
  ]);

  const swarmCapabilities = [
    { name: "Coordinated Search Patterns", progress: 92, color: "bg-safety" },
    { name: "Dynamic Load Balancing", progress: 88, color: "bg-bay-blue" },
    { name: "Collision Avoidance", progress: 98, color: "bg-odisha-orange" },
    { name: "Weather Adaptation", progress: 85, color: "bg-emergency" }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "default";
      case "deploying": return "secondary"; 
      case "standby": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-bay-blue" />
            Drone Swarm Coordination
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Active Swarms */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Active Swarms</h3>
            <div className="grid gap-4">
              {activeSwarms.map((swarm) => (
                <Card key={swarm.id} className="border-l-4 border-l-bay-blue">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{swarm.name}</h4>
                          <Badge variant={getStatusColor(swarm.status)}>{swarm.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{swarm.mission}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm">
                          <Bot className="w-4 h-4" />
                          <span>{swarm.droneCount} drones</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Coverage Area</p>
                        <p className="font-medium">{swarm.coverage}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Efficiency</p>
                        <div className="flex items-center gap-2">
                          <Progress value={swarm.efficiency} className="h-2 flex-1" />
                          <span className="text-sm font-medium">{swarm.efficiency}%</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Location</p>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="text-sm">{swarm.location}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Coordination</p>
                        <div className="flex items-center gap-1">
                          <Radio className="w-3 h-3" />
                          <span className="text-sm">{swarm.coordination}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Swarm</Button>
                      <Button variant="outline" size="sm">Real-time Feed</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Swarm Capabilities */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Swarm Intelligence Capabilities</h3>
            <div className="space-y-3">
              {swarmCapabilities.map((capability, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{capability.name}</span>
                    <span className="font-medium">{capability.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`${capability.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${capability.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deploy New Swarm */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">Deploy Emergency Swarm</h4>
                  <p className="text-sm text-muted-foreground">
                    Rapidly deploy coordinated drone swarm for large-scale operations
                  </p>
                </div>
                <button 
                  className={vayusetuButtonVariants({ variant: "emergency" })}
                  onClick={() => onSwarmDeploy?.({ type: 'emergency', timestamp: new Date() })}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Deploy Swarm
                </button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default DroneSwarmCoordination;