import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Brain, TrendingUp, Package, Users, AlertTriangle, Calendar, BarChart3 } from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";

interface ForecastingProps {
  onForecastUpdate?: (forecastData: any) => void;
}

const AIDemandForecasting: React.FC<ForecastingProps> = ({ onForecastUpdate }) => {
  const [activeForecasts, setActiveForecasts] = useState([
    {
      id: "FC-001",
      region: "Coastal Odisha",
      disaster: "Cyclone Impact",
      predictedNeed: "Medical Supplies",
      demand: 850,
      confidence: 92,
      timeframe: "Next 6 hours",
      priority: "Critical",
      aiModel: "LSTM + Weather Data"
    },
    {
      id: "FC-002",
      region: "Bhubaneswar Metro",
      disaster: "Urban Flooding",
      predictedNeed: "Food & Water",
      demand: 1200,
      confidence: 87,
      timeframe: "Next 12 hours", 
      priority: "High",
      aiModel: "Ensemble + Satellite"
    },
    {
      id: "FC-003",
      region: "Rural Interior",
      disaster: "Communication Blackout",
      predictedNeed: "Network Equipment",
      demand: 45,
      confidence: 78,
      timeframe: "Next 24 hours",
      priority: "Medium",
      aiModel: "Neural Network"
    }
  ]);

  const forecastingCapabilities = [
    { name: "Weather Pattern Analysis", accuracy: 94, model: "Deep Learning" },
    { name: "Population Density Mapping", accuracy: 91, model: "GIS + AI" },
    { name: "Historical Disaster Correlation", accuracy: 88, model: "Time Series" },
    { name: "Real-time Demand Adjustment", accuracy: 85, model: "Reinforcement Learning" }
  ];

  const resourcePredictions = [
    { resource: "Medical Supplies", current: 2400, predicted: 3800, trend: "+58%" },
    { resource: "Food Packets", current: 5600, predicted: 7200, trend: "+29%" },
    { resource: "Communication Equipment", current: 180, predicted: 310, trend: "+72%" },
    { resource: "Emergency Shelter", current: 450, predicted: 680, trend: "+51%" }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical": return "destructive";
      case "high": return "secondary";
      case "medium": return "outline";
      default: return "outline";
    }
  };

  const getTrendColor = (trend: string) => {
    return trend.startsWith('+') ? "text-emergency" : "text-safety";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-odisha-orange" />
            AI Demand Forecasting
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Active Forecasts */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Active Demand Predictions</h3>
            <div className="grid gap-4">
              {activeForecasts.map((forecast) => (
                <Card key={forecast.id} className="border-l-4 border-l-odisha-orange">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{forecast.region}</h4>
                          <Badge variant={getPriorityColor(forecast.priority)}>{forecast.priority}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{forecast.disaster}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{forecast.confidence}% confidence</p>
                        <Progress value={forecast.confidence} className="h-1 w-16" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Predicted Need</p>
                        <div className="flex items-center gap-1">
                          <Package className="w-3 h-3" />
                          <span className="text-sm font-medium">{forecast.predictedNeed}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Demand Volume</p>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          <span className="text-sm font-medium">{forecast.demand} units</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Timeframe</p>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span className="text-sm">{forecast.timeframe}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">AI Model</p>
                        <div className="flex items-center gap-1">
                          <Brain className="w-3 h-3" />
                          <span className="text-sm">{forecast.aiModel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Pre-Position Resources</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Forecasting Models */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">AI Model Performance</h3>
            <div className="space-y-3">
              {forecastingCapabilities.map((capability, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{capability.name}</p>
                    <p className="text-sm text-muted-foreground">{capability.model}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-medium">{capability.accuracy}% accuracy</p>
                    <Progress value={capability.accuracy} className="h-2 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resource Demand Predictions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Resource Demand Trends</h3>
            <div className="grid grid-cols-2 gap-4">
              {resourcePredictions.map((prediction, index) => (
                <Card key={index} className="bg-muted/30">
                  <CardContent className="pt-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{prediction.resource}</h4>
                        <span className={`text-sm font-medium ${getTrendColor(prediction.trend)}`}>
                          {prediction.trend}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Current: {prediction.current}</span>
                          <span>Predicted: {prediction.predicted}</span>
                        </div>
                        <Progress 
                          value={(prediction.current / prediction.predicted) * 100} 
                          className="h-2" 
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Generate New Forecast */}
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">Generate Real-time Forecast</h4>
                  <p className="text-sm text-muted-foreground">
                    Use latest satellite and weather data for updated predictions
                  </p>
                </div>
                <button 
                  className={vayusetuButtonVariants({ variant: "odisha" })}
                  onClick={() => onForecastUpdate?.({ type: 'realtime', timestamp: new Date() })}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Update Forecast
                </button>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIDemandForecasting;