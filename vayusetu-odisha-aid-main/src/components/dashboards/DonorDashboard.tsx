import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Heart, 
  MapPin, 
  Package, 
  TrendingUp, 
  Users, 
  DollarSign,
  Truck,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react";
import { vayusetuButtonVariants } from "@/components/ui/button-variants";

interface DonorDashboardProps {
  userEmail: string;
  onLogout: () => void;
}

const DonorDashboard: React.FC<DonorDashboardProps> = ({ userEmail, onLogout }) => {
  const [donationAmount, setDonationAmount] = useState('');
  const [selectedResource, setSelectedResource] = useState('');

  const affectedZones = [
    {
      id: "AZ001",
      name: "Bhubaneswar Flood Zone",
      severity: "High",
      peopleAffected: 1250,
      urgentNeeds: ["Medical Supplies", "Food Packets", "Clean Water"],
      currentDonations: 75000,
      targetAmount: 100000,
      dronesActive: 3
    },
    {
      id: "AZ002", 
      name: "Cuttack Coastal Area",
      severity: "Critical",
      peopleAffected: 2100,
      urgentNeeds: ["Emergency Shelter", "Rescue Equipment", "Communications"],
      currentDonations: 45000,
      targetAmount: 150000,
      dronesActive: 5
    },
    {
      id: "AZ003",
      name: "Puri District Relief",
      severity: "Medium",
      peopleAffected: 800,
      urgentNeeds: ["Food Supplies", "Medical Aid", "Temporary Housing"],
      currentDonations: 32000,
      targetAmount: 50000,
      dronesActive: 2
    }
  ];

  const donationHistory = [
    {
      id: "DON001",
      date: "2024-01-15",
      amount: 5000,
      type: "Monetary",
      zone: "Bhubaneswar Flood Zone",
      status: "Delivered",
      droneId: "VYS-DR-001"
    },
    {
      id: "DON002",
      date: "2024-01-14", 
      amount: 50,
      type: "Medical Supplies",
      zone: "Cuttack Coastal Area",
      status: "In Transit",
      droneId: "VYS-DR-003"
    },
    {
      id: "DON003",
      date: "2024-01-13",
      amount: 3000,
      type: "Monetary",
      zone: "Puri District Relief",
      status: "Delivered",
      droneId: "VYS-DR-007"
    }
  ];

  const impactStats = [
    { title: "Total Donated", value: "₹28,000", icon: DollarSign, color: "text-safety" },
    { title: "People Helped", value: "156", icon: Users, color: "text-bay-blue" },
    { title: "Successful Deliveries", value: "12", icon: CheckCircle, color: "text-odisha-orange" },
    { title: "Active Donations", value: "3", icon: Truck, color: "text-emergency" }
  ];

  const resourceTypes = [
    "Medical Supplies",
    "Food Packets", 
    "Clean Water",
    "Emergency Shelter",
    "Communications Equipment",
    "Rescue Equipment"
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical": return "destructive";
      case "high": return "secondary";
      case "medium": return "outline";
      default: return "secondary";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered": return "text-safety";
      case "in transit": return "text-bay-blue";
      case "pending": return "text-muted-foreground";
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
              Vayusetu Donors
            </h1>
            <Badge variant="secondary">Donor Access</Badge>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{userEmail}</span>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Impact Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {impactStats.map((stat, index) => {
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
        <Tabs defaultValue="zones" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="zones">Affected Zones</TabsTrigger>
            <TabsTrigger value="donate">Make Donation</TabsTrigger>
            <TabsTrigger value="tracking">Track Donations</TabsTrigger>
            <TabsTrigger value="impact">Impact Report</TabsTrigger>
          </TabsList>

          <TabsContent value="zones" className="space-y-6">
            <div className="grid gap-6">
              {affectedZones.map((zone) => (
                <Card key={zone.id} className="hover:shadow-lg transition-all duration-200">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{zone.name}</CardTitle>
                          <Badge variant={getSeverityColor(zone.severity)}>{zone.severity}</Badge>
                        </div>
                        <CardDescription className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {zone.peopleAffected.toLocaleString()} people affected
                        </CardDescription>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="text-sm text-muted-foreground">Drones Active</p>
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="w-4 h-4 text-bay-blue" />
                          <span className="font-medium">{zone.dronesActive}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Donations Progress</span>
                        <span className="font-medium">
                          ₹{zone.currentDonations.toLocaleString()} / ₹{zone.targetAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-safety to-bay-blue h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(zone.currentDonations / zone.targetAmount) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {Math.round((zone.currentDonations / zone.targetAmount) * 100)}% funded
                      </p>
                    </div>

                    {/* Urgent Needs */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Urgent Needs:</p>
                      <div className="flex flex-wrap gap-1">
                        {zone.urgentNeeds.map((need, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {need}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className={vayusetuButtonVariants({ variant: "role-donor" })}>
                        <Heart className="w-4 h-4 mr-2" />
                        Donate Now
                      </button>
                      <Button variant="outline">
                        <MapPin className="w-4 h-4 mr-2" />
                        View on Map
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="donate" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Monetary Donation</CardTitle>
                  <CardDescription>Contribute funds for emergency relief operations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Donation Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[1000, 5000, 10000].map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setDonationAmount(amount.toString())}
                      >
                        ₹{amount}
                      </Button>
                    ))}
                  </div>
                  <button className={vayusetuButtonVariants({ variant: "role-donor", size: "lg" })}>
                    <DollarSign className="w-4 h-4 mr-2" />
                    Donate ₹{donationAmount || '0'}
                  </button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resource Donation</CardTitle>
                  <CardDescription>Contribute physical resources and supplies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Select Resource Type</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {resourceTypes.map((resource) => (
                        <Button
                          key={resource}
                          variant={selectedResource === resource ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedResource(resource)}
                        >
                          {resource}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <button className={vayusetuButtonVariants({ variant: "role-donor", size: "lg" })}>
                    <Package className="w-4 h-4 mr-2" />
                    Donate {selectedResource || 'Resources'}
                  </button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Donation History & Tracking</CardTitle>
                <CardDescription>Track your contributions and their impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {donationHistory.map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{donation.id}</Badge>
                          <Badge variant="secondary">{donation.type}</Badge>
                          <Badge variant="outline" className={getStatusColor(donation.status)}>
                            {donation.status}
                          </Badge>
                        </div>
                        <h4 className="font-medium">
                          {donation.type === "Monetary" ? `₹${donation.amount.toLocaleString()}` : `${donation.amount} units`}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {donation.zone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {donation.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Truck className="w-3 h-3" />
                            {donation.droneId}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Track Live
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="impact" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Your Impact Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-safety rounded-full"></div>
                      <span className="text-sm">Helped provide medical aid to 47 people</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-bay-blue rounded-full"></div>
                      <span className="text-sm">Contributed to 12 successful rescue missions</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-odisha-orange rounded-full"></div>
                      <span className="text-sm">Enabled delivery of 85 relief packages</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-emergency rounded-full"></div>
                      <span className="text-sm">Supported 3 critical emergency responses</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Transparency Report
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Funds Utilized</span>
                      <span className="font-medium">92.5%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-safety h-2 rounded-full w-11/12"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Delivery Success Rate</span>
                      <span className="font-medium">98.2%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-bay-blue h-2 rounded-full w-full"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Blockchain Verified</span>
                      <span className="font-medium">100%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-odisha-orange h-2 rounded-full w-full"></div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    All transactions are verified on blockchain for complete transparency
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default DonorDashboard;