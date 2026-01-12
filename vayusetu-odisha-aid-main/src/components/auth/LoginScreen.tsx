import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Users, Heart, Plane, AlertTriangle, MapPin } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";
import heroImage from "@/assets/hero-disaster-relief.jpg";
import logo from "@/assets/vayusetu-logo.png";

interface LoginScreenProps {
  onLogin: (role: 'user' | 'government' | 'donor', credentials: { email: string; password: string }) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [selectedRole, setSelectedRole] = useState<'user' | 'government' | 'donor'>('user');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole, credentials);
  };

  const roles = [
    {
      id: 'user' as const,
      title: 'Emergency User',
      description: 'Victims & requesters seeking emergency assistance',
      icon: AlertTriangle,
      features: ['SOS Alerts', 'Live Video Calls', 'GPS Sharing', 'Multilingual Support'],
      variant: 'role-user' as const
    },
    {
      id: 'government' as const,
      title: 'Government & NGOs',
      description: 'Emergency response coordination and management',
      icon: Shield,
      features: ['Unified Dashboard', 'Drone Tracking', 'AI Detection', 'Resource Management'],
      variant: 'role-government' as const
    },
    {
      id: 'donor' as const,
      title: 'Donors & Volunteers',
      description: 'Contributing resources and tracking impact',
      icon: Heart,
      features: ['Affected Zone View', 'Donation Tracking', 'Impact Analytics', 'Transparency'],
      variant: 'role-donor' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Column - Branding */}
          <div className="text-center lg:text-left space-y-6">
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <img src={logo} alt="Vayusetu Logo" className="w-16 h-16" />
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-odisha-orange to-bay-blue bg-clip-text text-transparent">
                  Vayusetu
                </h1>
                <p className="text-lg text-muted-foreground">वायुसेतु</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl lg:text-3xl font-semibold text-foreground">
                Drone-Based Disaster Relief Platform
              </h2>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0">
                Advanced emergency response system powered by AI, drones, and real-time coordination for Odisha Government.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-sm">
                <Plane className="w-4 h-4 text-odisha-orange" />
                <span>AI-Powered Drones</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-bay-blue" />
                <span>Real-time Tracking</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <AlertTriangle className="w-4 h-4 text-emergency" />
                <span>Emergency Response</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-safety" />
                <span>Multi-role Access</span>
              </div>
            </div>
          </div>

          {/* Right Column - Login Form */}
          <Card className="w-full max-w-md mx-auto shadow-2xl border-0 bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Access Vayusetu</CardTitle>
              <CardDescription>
                Select your role and sign in to continue
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Select Role</Label>
                <div className="grid gap-2">
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <Button
                        key={role.id}
                        className={
                          selectedRole === role.id 
                            ? vayusetuButtonVariants({ variant: role.variant }) 
                            : "border-2 hover:border-primary/50 inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all"
                        }
                        onClick={() => setSelectedRole(role.id)}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {role.title}
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={credentials.email}
                    onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className={vayusetuButtonVariants({ variant: "odisha", size: "lg" })}
                  disabled={!credentials.email || !credentials.password}
                >
                  Sign In as {roles.find(r => r.id === selectedRole)?.title}
                </Button>
              </form>

              {/* Selected Role Info */}
              {selectedRole && (
                <div className="p-4 rounded-lg bg-muted/50 border border-primary/20">
                  <div className="text-sm space-y-2">
                    <p className="font-medium text-foreground">
                      {roles.find(r => r.id === selectedRole)?.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {roles.find(r => r.id === selectedRole)?.features.map((feature, index) => (
                        <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;