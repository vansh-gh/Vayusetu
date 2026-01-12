import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Phone, Video, MapPin, MessageSquare, Shield, Zap, Users, Mic, Upload, Globe, Wifi, WifiOff } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";
import { useToast } from "@/components/ui/use-toast";

interface UserDashboardProps {
  userEmail: string;
  onLogout: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ userEmail, onLogout }) => {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [currentLocation, setCurrentLocation] = useState<GeolocationPosition | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const { toast } = useToast();

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Get GPS location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation(position);
        },
        (error) => {
          console.error('Error getting location:', error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }
  }, []);

  const handleOfflineSOS = () => {
    // Store SOS request locally for when connection is restored
    const sosData = {
      timestamp: new Date().toISOString(),
      location: currentLocation,
      type: 'emergency_sos',
      userEmail
    };
    
    localStorage.setItem('pendingSOS', JSON.stringify(sosData));
    setEmergencyActive(true);
    
    toast({
      title: isOnline ? "SOS Alert Sent" : "SOS Alert Queued",
      description: isOnline ? "Rescue teams notified" : "Will send when connection restored",
      variant: isOnline ? "default" : "destructive"
    });
  };

  const handleLocationShare = () => {
    if (currentLocation) {
      const locationData = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        accuracy: currentLocation.coords.accuracy,
        timestamp: new Date().toISOString()
      };
      
      toast({
        title: "Location Shared",
        description: `Coordinates: ${locationData.latitude.toFixed(6)}, ${locationData.longitude.toFixed(6)}`,
      });
    } else {
      toast({
        title: "Location Unavailable",
        description: "Please enable GPS and try again",
        variant: "destructive"
      });
    }
  };

  const handleVoiceUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'audio/*,video/*';
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        toast({
          title: "Media Uploaded",
          description: `${file.name} ready for analysis`,
        });
      }
    };
    input.click();
  };

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'odia', label: 'ଓଡ଼ିଆ (Odia)' },
    { value: 'hindi', label: 'हिंदी (Hindi)' },
    { value: 'santali', label: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)' },
    { value: 'ho', label: 'Ho' },
    { value: 'kui', label: 'Kui' }
  ];

  const emergencyServices = [
    {
      title: "Emergency SOS",
      description: "Immediate emergency alert with GPS location (Works Offline)",
      icon: AlertTriangle,
      action: "Send SOS Alert",
      variant: "emergency" as const,
      status: emergencyActive ? "Active" : "Ready",
      handler: handleOfflineSOS
    },
    {
      title: "Live Video Call",
      description: "Connect with rescue teams via video",
      icon: Video,
      action: "Start Video Call",
      variant: "role-user" as const,
      status: isOnline ? "Available" : "Offline",
      handler: () => toast({ title: "Video Call", description: "Connecting to rescue teams..." })
    },
    {
      title: "Audio Emergency", 
      description: "Voice communication with responders",
      icon: Phone,
      action: "Start Audio Call",
      variant: "role-user" as const,
      status: isOnline ? "Available" : "Offline",
      handler: () => toast({ title: "Audio Call", description: "Connecting to rescue teams..." })
    }
  ];

  const quickActions = [
    { title: "Share GPS Location", icon: MapPin, description: "Share real-time location", handler: handleLocationShare },
    { title: "Upload Voice/Video", icon: Upload, description: "Share surroundings for analysis", handler: handleVoiceUpload },
    { title: "Request Medical Aid", icon: Shield, description: "Medical emergency assistance", handler: () => toast({ title: "Medical Aid", description: "Medical team notified" }) },
    { title: "Report Damage", icon: MessageSquare, description: "Report infrastructure damage", handler: () => toast({ title: "Damage Report", description: "Report submitted" }) }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-odisha-orange to-bay-blue bg-clip-text text-transparent">
              Vayusetu
            </h1>
            <Badge variant="secondary">Emergency User</Badge>
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-safety" />
              ) : (
                <WifiOff className="w-4 h-4 text-emergency" />
              )}
              <span className="text-xs text-muted-foreground">
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-32">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">{userEmail}</span>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Emergency Status Banner */}
        {emergencyActive && (
          <Card className="border-emergency bg-emergency/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 bg-emergency/20 rounded-full">
                    <AlertTriangle className="w-6 h-6 text-emergency animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emergency">Emergency Alert Active</h3>
                    <p className="text-sm text-muted-foreground">Rescue teams have been notified. Help is on the way.</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setEmergencyActive(false)}
                  className="border-emergency text-emergency hover:bg-emergency hover:text-white"
                >
                  Cancel Alert
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emergency Services */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground">Emergency Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {emergencyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-200">
                  <CardHeader className="text-center">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Badge variant={service.status === "Active" ? "destructive" : "secondary"}>
                        {service.status}
                      </Badge>
                      {service.status === "Active" && (
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4 text-emergency animate-pulse" />
                          <span className="text-sm text-emergency">Live</span>
                        </div>
                      )}
                    </div>
                    <button 
                      className={vayusetuButtonVariants({ variant: service.variant, size: "lg" })}
                      onClick={service.handler}
                      disabled={service.status === "Active" || (!isOnline && service.variant !== "emergency")}
                    >
                      {service.action}
                    </button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="hover:shadow-md transition-all duration-200 cursor-pointer" onClick={action.handler}>
                  <CardContent className="pt-6 text-center space-y-2">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto bg-muted rounded-full">
                      <Icon className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-sm">{action.title}</h3>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Safety Information */}
        <Card className="bg-safety/5 border-safety/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-safety">
              <Shield className="w-5 h-5" />
              Safety Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              • Keep your phone charged and location services enabled
            </p>
            <p className="text-sm text-muted-foreground">
              • Stay in a safe location when possible
            </p>
            <p className="text-sm text-muted-foreground">
              • Follow instructions from emergency responders
            </p>
            <p className="text-sm text-muted-foreground">
              • Use SOS alerts only for genuine emergencies
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default UserDashboard;