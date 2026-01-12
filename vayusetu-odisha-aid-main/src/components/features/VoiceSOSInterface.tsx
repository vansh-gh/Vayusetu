import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mic, Phone, Volume2, Languages, AlertTriangle, Clock, User } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";
import { useToast } from "@/components/ui/use-toast";

interface VoiceSOSProps {
  onEmergencyCall?: (sosData: any) => void;
}

const VoiceSOSInterface: React.FC<VoiceSOSProps> = ({ onEmergencyCall }) => {
  const [isListening, setIsListening] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('odia');
  const [activeCalls, setActiveCalls] = useState([
    {
      id: "IVR-001",
      caller: "Rural Area - Kendrapara",
      language: "Odia",
      duration: "00:02:34",
      status: "Active",
      priority: "High",
      needType: "Medical Emergency"
    },
    {
      id: "IVR-002", 
      caller: "Tribal Zone - Mayurbhanj",
      language: "Santali",
      duration: "00:01:12",
      status: "Queued",
      priority: "Critical",
      needType: "Rescue Required"
    }
  ]);

  const { toast } = useToast();

  const supportedLanguages = [
    { code: 'odia', name: 'ଓଡ଼ିଆ (Odia)', flag: '🏴' },
    { code: 'hindi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
    { code: 'english', name: 'English', flag: '🇺🇸' },
    { code: 'santali', name: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)', flag: '🏹' },
    { code: 'ho', name: 'Ho', flag: '🏕️' },
    { code: 'kui', name: 'Kui', flag: '🌾' }
  ];

  const ivrCapabilities = [
    "Automatic language detection",
    "Emergency keyword recognition", 
    "GPS location extraction from voice",
    "Sentiment analysis for urgency",
    "Background noise filtering",
    "Offline-capable voice processing"
  ];

  const voiceCommands = [
    { phrase: "Emergency help needed", action: "immediate_response" },
    { phrase: "Medical emergency", action: "medical_dispatch" },
    { phrase: "Trapped need rescue", action: "rescue_team" },
    { phrase: "Send food water", action: "supply_delivery" },
    { phrase: "Family member missing", action: "search_operation" }
  ];

  const handleVoiceActivation = () => {
    setIsListening(!isListening);
    if (!isListening) {
      toast({
        title: "Voice SOS Activated",
        description: "Listening for emergency keywords in multiple languages...",
      });
      onEmergencyCall?.({ 
        type: 'voice_sos', 
        language: currentLanguage, 
        timestamp: new Date() 
      });
    } else {
      toast({
        title: "Voice SOS Deactivated",
        description: "Voice recognition stopped.",
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical": return "destructive";
      case "high": return "secondary";
      case "medium": return "outline";
      default: return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "default";
      case "queued": return "secondary";
      case "resolved": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="w-6 h-6 text-emergency" />
            Voice-Enabled SOS (IVR)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Voice Activation Panel */}
          <Card className="bg-gradient-to-br from-emergency/10 to-transparent border-emergency/20">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center">
                  <button
                    onClick={handleVoiceActivation}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isListening 
                        ? 'bg-emergency text-white animate-pulse' 
                        : 'bg-emergency/20 text-emergency hover:bg-emergency/30'
                    }`}
                  >
                    <Mic className="w-12 h-12" />
                  </button>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    {isListening ? 'Listening for Emergency...' : 'Press to Activate Voice SOS'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Works in {supportedLanguages.length} languages including tribal dialects
                  </p>
                </div>
                {isListening && (
                  <div className="flex items-center justify-center gap-2 text-emergency">
                    <Volume2 className="w-4 h-4 animate-pulse" />
                    <span className="text-sm">Speak clearly in any supported language</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Active IVR Calls */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Active Voice Calls</h3>
            <div className="space-y-3">
              {activeCalls.map((call) => (
                <Card key={call.id} className="border-l-4 border-l-emergency">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{call.caller}</h4>
                          <Badge variant={getPriorityColor(call.priority)}>{call.priority}</Badge>
                          <Badge variant={getStatusColor(call.status)}>{call.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{call.needType}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="w-3 h-3" />
                          <span>{call.duration}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Languages className="w-4 h-4" />
                        <span className="text-sm">{call.language}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Phone className="w-3 h-3 mr-1" />
                          Join Call
                        </Button>
                        <Button variant="outline" size="sm">
                          <User className="w-3 h-3 mr-1" />
                          Dispatch
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Language Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Supported Languages</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {supportedLanguages.map((lang) => (
                <Card 
                  key={lang.code} 
                  className={`cursor-pointer transition-all duration-200 ${
                    currentLanguage === lang.code ? 'border-emergency bg-emergency/5' : 'hover:shadow-md'
                  }`}
                  onClick={() => setCurrentLanguage(lang.code)}
                >
                  <CardContent className="pt-3 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{lang.flag}</span>
                      <span className="text-sm font-medium">{lang.name}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* IVR Capabilities */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">IVR System Capabilities</h3>
            <div className="grid grid-cols-2 gap-3">
              {ivrCapabilities.map((capability, index) => (
                <div key={index} className="flex items-center gap-2 p-3 border rounded-lg">
                  <div className="w-2 h-2 bg-safety rounded-full"></div>
                  <span className="text-sm">{capability}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Voice Commands Reference */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Emergency Voice Commands</h3>
            <div className="space-y-2">
              {voiceCommands.map((command, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                  <span className="text-sm font-medium">"{command.phrase}"</span>
                  <Badge variant="outline" className="text-xs">{command.action.replace('_', ' ')}</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* System Status */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">IVR System Status</h4>
                  <p className="text-sm text-muted-foreground">
                    Voice recognition active • 24/7 emergency hotline operational
                  </p>
                </div>
                <button className={vayusetuButtonVariants({ variant: "success" })}>
                  <Phone className="w-4 h-4 mr-2" />
                  Test System
                </button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoiceSOSInterface;