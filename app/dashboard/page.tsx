"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import {
  Gauge,
  Fuel,
  Clock,
  Zap,
  Navigation,
  History,
  Bell,
  Settings,
  MapPin,
  TrendingUp,
  Calendar,
  Filter,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  BellRing,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Square,
  Route,
  Compass,
  Target,
  Search,
  MoreVertical,
} from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { saveRide, getRides, RideData } from "@/lib/api";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useUser } from "@/contexts/UserContext";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [expandedRide, setExpandedRide] = useState<number | null>(null);
  const [isRiding, setIsRiding] = useState(false);
  const [rideStartTime, setRideStartTime] = useState<Date | null>(null);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [tripDistance, setTripDistance] = useState(0);
  const [alertSettings, setAlertSettings] = useState({
    lowFuelThreshold: 25,
    criticalFuelThreshold: 10,
    soundEnabled: true,
    vibrationEnabled: true,
    pushNotifications: true,
  });
  const [recentRides, setRecentRides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  // Load rides from API on component mount
  useEffect(() => {
    const fetchRides = async () => {
      try {
        const userId = user?.id;
        const rides = await getRides(userId);
        setRecentRides(rides);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch rides:", error);
        // Use mock data if API fails
        setRecentRides([
          {
            id: 1,
            date: "2024-01-15",
            distance: 25.4,
            duration: "1h 15m",
            fuel: 12,
            avgSpeed: 38,
            maxSpeed: 65,
            efficiency: 42.3,
            route: "City Center → Mall",
            weather: "Sunny",
          },
          {
            id: 2,
            date: "2024-01-14",
            distance: 18.7,
            duration: "45m",
            fuel: 8,
            avgSpeed: 35,
            maxSpeed: 58,
            efficiency: 46.8,
            route: "Home → Office",
            weather: "Cloudy",
          },
          {
            id: 3,
            date: "2024-01-13",
            distance: 32.1,
            duration: "1h 30m",
            fuel: 15,
            avgSpeed: 42,
            maxSpeed: 72,
            efficiency: 38.9,
            route: "Highway Trip",
            weather: "Clear",
          },
          {
            id: 4,
            date: "2024-01-12",
            distance: 22.8,
            duration: "1h 05m",
            fuel: 10,
            avgSpeed: 40,
            maxSpeed: 68,
            efficiency: 44.2,
            route: "Downtown Loop",
            weather: "Rainy",
          },
          {
            id: 5,
            date: "2024-01-11",
            distance: 15.3,
            duration: "35m",
            fuel: 6,
            avgSpeed: 33,
            maxSpeed: 55,
            efficiency: 48.1,
            route: "Local Errands",
            weather: "Sunny",
          },
        ]);
        setLoading(false);
      }
    };

    fetchRides();
  }, [user]);

  const metrics = {
    currentMileage: 15420,
    fuelLevel: 75,
    tripDuration: "2h 45m",
    averageSpeed: 42,
    todayDistance: 85.2,
    fuelEfficiency: 45.8,
  };

  const alerts = [
    {
      id: 1,
      type: "warning",
      title: "Low Fuel Alert",
      message: "Fuel level is at 25%. Consider refueling soon.",
      time: "2 hours ago",
      isRead: false,
      priority: "medium",
    },
    {
      id: 2,
      type: "info",
      title: "Maintenance Reminder",
      message: "Your bike is due for service in 500 km.",
      time: "1 day ago",
      isRead: true,
      priority: "low",
    },
    {
      id: 3,
      type: "success",
      title: "Efficiency Goal Achieved",
      message: "Great job! You achieved 45+ km/l efficiency today.",
      time: "2 days ago",
      isRead: true,
      priority: "low",
    },
    {
      id: 4,
      type: "critical",
      title: "Critical Fuel Level",
      message: "Fuel level is critically low at 8%. Find nearest fuel station.",
      time: "3 days ago",
      isRead: true,
      priority: "high",
    },
    {
      id: 5,
      type: "info",
      title: "Weekly Summary",
      message: "You rode 155.6 km this week with average efficiency of 44.2 km/l.",
      time: "1 week ago",
      isRead: true,
      priority: "low",
    },
  ];

  const weeklyData = [
    { day: "Mon", distance: 25.4, efficiency: 42.3 },
    { day: "Tue", distance: 18.7, efficiency: 46.8 },
    { day: "Wed", distance: 32.1, efficiency: 38.9 },
    { day: "Thu", distance: 22.8, efficiency: 44.2 },
    { day: "Fri", distance: 15.3, efficiency: 48.1 },
    { day: "Sat", distance: 28.9, efficiency: 41.5 },
    { day: "Sun", distance: 12.4, efficiency: 49.2 },
  ];

  const nearbyPlaces = [
    { id: 1, name: "Shell Gas Station", distance: "0.8 km", type: "fuel", eta: "3 min" },
    { id: 2, name: "City Mall", distance: "2.1 km", type: "destination", eta: "8 min" },
    { id: 3, name: "Bike Service Center", distance: "1.5 km", type: "service", eta: "6 min" },
    { id: 4, name: "Central Park", distance: "3.2 km", type: "destination", eta: "12 min" },
  ];

  // Simulate ride tracking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRiding) {
      interval = setInterval(() => {
        setCurrentSpeed(Math.floor(Math.random() * 20) + 30); // 30-50 km/h
        setTripDistance((prev) => prev + 0.1); // Increment distance
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isRiding]);

  const startRide = () => {
    setIsRiding(true);
    setRideStartTime(new Date());
    setTripDistance(0);
  };

  const pauseRide = () => {
    setIsRiding(false);
  };

  const stopRide = async () => {
    setIsRiding(false);
    
    // Create ride data to save
    const rideData = {
      userId: user?.id,
      date: new Date().toISOString().split('T')[0],
      distance: parseFloat(tripDistance.toFixed(1)),
      duration: getRideDuration(),
      fuel: Math.round(tripDistance * 0.12), // Estimated fuel consumption
      avgSpeed: currentSpeed,
      maxSpeed: currentSpeed + Math.floor(Math.random() * 10),
      efficiency: parseFloat((tripDistance / (tripDistance * 0.12)).toFixed(1)),
      route: "Current Location → Destination",
      weather: "Clear"
    };
    
    try {
      // Save to API
      await saveRide(rideData);
      
      // Add to local state
      const newRide = {
        id: recentRides.length + 1,
        ...rideData
      };
      
      setRecentRides(prev => [newRide, ...prev]);
      toast.success("Ride saved successfully!");
    } catch (error) {
      console.error("Failed to save ride:", error);
      toast.error("Failed to save ride data");
    }
    
    setRideStartTime(null);
    setTripDistance(0);
    setCurrentSpeed(0);
  };

  const getRideDuration = () => {
    if (!rideStartTime) return "00:00";
    const now = new Date();
    const diff = now.getTime() - rideStartTime.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
      },
    },
    hover: {
      y: -5,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      y: -5,
      boxShadow: "0 10px 25px -5px rgba(0, 255, 127, 0.1), 0 10px 10px -5px rgba(0, 255, 127, 0.04)",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return <XCircle className="w-5 h-5 text-destructive" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-secondary" />;
      case "success":
        return <CheckCircle className="w-5 h-5 text-primary" />;
      default:
        return <Info className="w-5 h-5 text-accent" />;
    }
  };

  const getAlertBorderColor = (type: string) => {
    switch (type) {
      case "critical":
        return "border-l-destructive";
      case "warning":
        return "border-l-secondary";
      case "success":
        return "border-l-primary";
      default:
        return "border-l-accent";
    }
  };

  const getPlaceIcon = (type: string) => {
    switch (type) {
      case "fuel":
        return <Fuel className="w-4 h-4 text-secondary" />;
      case "service":
        return <Settings className="w-4 h-4 text-accent" />;
      default:
        return <MapPin className="w-4 h-4 text-primary" />;
    }
  };

  const unreadCount = alerts.filter((alert) => !alert.isRead).length;

  const MapView = () => (
    <ProtectedRoute>
      <div className="min-h-screen bg-background p-4 pb-20">
        <motion.div
          className="max-w-md mx-auto space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Navigation</h1>
              <p className="text-muted-foreground">GPS Tracking & Routes</p>
            </div>
            <Button variant="outline" size="sm" className="border-border bg-transparent">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border overflow-hidden">
              <div className="relative h-64 bg-gradient-to-br from-muted/50 to-muted/20 flex items-center justify-center">
                {/* Simulated Map Interface */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-2 border border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-foreground">Your Location</span>
                    </div>
                  </div>

                  {/* Route Line Simulation */}
                  <svg className="absolute inset-0 w-full h-full">
                    <path
                      d="M 50 200 Q 150 100 250 150 T 350 120"
                      stroke="#00ff7f"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="5,5"
                      className="animate-pulse"
                    />
                  </svg>

                  {/* Destination Marker */}
                  <div className="absolute bottom-8 right-8 bg-secondary/90 backdrop-blur-sm rounded-full p-2 border border-border">
                    <Target className="w-4 h-4 text-secondary-foreground" />
                  </div>
                </div>

                <div className="text-center space-y-2 z-10">
                  <Compass
                    className="w-12 h-12 text-primary mx-auto animate-spin"
                    style={{ animationDuration: "3s" }}
                  />
                  <p className="text-sm text-muted-foreground">Interactive Map View</p>
                  <p className="text-xs text-muted-foreground">GPS tracking enabled</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Current Ride Stats */}
          {isRiding && (
            <motion.div variants={itemVariants}>
              <Card className="bg-card border-border border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                      <span className="font-medium text-primary">Ride in Progress</span>
                    </div>
                    <Badge variant="secondary" className="bg-primary/20 text-primary">
                      Live
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold text-secondary">{currentSpeed}</p>
                      <p className="text-xs text-muted-foreground">km/h</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-primary">{tripDistance.toFixed(1)}</p>
                      <p className="text-xs text-muted-foreground">km</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-accent">{getRideDuration()}</p>
                      <p className="text-xs text-muted-foreground">time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Route Search */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <Route className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">Route Planning</span>
                </div>
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Enter destination..." className="pl-10 bg-muted/50 border-border" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-border bg-transparent">
                      <Navigation className="w-4 h-4 mr-2" />
                      Navigate
                    </Button>
                    <Button size="sm" variant="outline" className="border-border bg-transparent">
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Ride Controls */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-4">
                  {!isRiding ? (
                    <Button
                      onClick={startRide}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Ride
                    </Button>
                  ) : (
                    <>
                      <Button onClick={pauseRide} variant="outline" className="border-border bg-transparent h-12 px-6">
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </Button>
                      <Button onClick={stopRide} variant="destructive" className="h-12 px-6">
                        <Square className="w-5 h-5 mr-2" />
                        Stop
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Nearby Places */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Nearby Places
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {nearbyPlaces.map((place) => (
                  <div key={place.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        {getPlaceIcon(place.type)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{place.name}</p>
                        <p className="text-sm text-muted-foreground">{place.distance} away</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-secondary">{place.eta}</p>
                      <Button size="sm" variant="ghost" className="text-primary hover:bg-primary/10 h-6 px-2">
                        Navigate
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            <Card className="bg-card border-border">
              <CardContent className="p-3 text-center">
                <Fuel className="w-6 h-6 text-secondary mx-auto mb-1" />
                <p className="text-lg font-bold text-secondary">{metrics.fuelLevel}%</p>
                <p className="text-xs text-muted-foreground">Fuel Level</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 text-center">
                <Zap className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-lg font-bold text-primary">{metrics.averageSpeed}</p>
                <p className="text-xs text-muted-foreground">Avg Speed</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4"
          >
            <div className="max-w-md mx-auto flex justify-around">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("dashboard")}
                className={activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Gauge className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "history" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("history")}
                className={activeTab === "history" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <History className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "alerts" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("alerts")}
                className={activeTab === "alerts" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </Button>
              <Button
                variant={activeTab === "map" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("map")}
                className={activeTab === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("settings")}
                className={activeTab === "settings" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );

  const DashboardView = () => (
    <ProtectedRoute>
      <div className="min-h-screen bg-background p-4">
        <motion.div
          className="max-w-md mx-auto space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-primary">RideWise</h1>
            <p className="text-muted-foreground">Smart Bike Tracking</p>
          </motion.div>

          {/* Main Metrics Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
            <motion.div
              whileHover={cardHoverVariants.hover}
              className="cursor-pointer"
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Gauge className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-primary">{metrics.currentMileage.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Total Miles</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={cardHoverVariants.hover}
              className="cursor-pointer"
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Fuel className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-secondary">{metrics.fuelLevel}%</p>
                  <p className="text-sm text-muted-foreground">Fuel Level</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={cardHoverVariants.hover}
              className="cursor-pointer"
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{metrics.tripDuration}</p>
                  <p className="text-sm text-muted-foreground">Trip Time</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              whileHover={cardHoverVariants.hover}
              className="cursor-pointer"
            >
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-primary">{metrics.averageSpeed}</p>
                  <p className="text-sm text-muted-foreground">Avg Speed</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Today's Stats */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Today's Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Distance</span>
                  <span className="font-semibold text-primary">{metrics.todayDistance} km</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Fuel Efficiency</span>
                  <span className="font-semibold text-secondary">{metrics.fuelEfficiency} km/l</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(metrics.todayDistance / 100) * 100}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-12"
              onClick={() => setActiveTab("map")}
            >
              <Navigation className="w-4 h-4 mr-2" />
              Start Ride
            </Button>
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-card h-12 bg-transparent"
              onClick={() => setActiveTab("history")}
            >
              <History className="w-4 h-4 mr-2" />
              View History
            </Button>
          </motion.div>

          {/* Recent Rides Preview */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Recent Rides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {loading ? (
                  <div className="flex justify-center items-center h-20">
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : recentRides.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No rides recorded yet</p>
                ) : (
                  recentRides.slice(0, 2).map((ride) => (
                    <div key={ride.id} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{ride.distance} km</p>
                        <p className="text-sm text-muted-foreground">{ride.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-secondary">{ride.duration}</p>
                        <p className="text-xs text-muted-foreground">{ride.fuel}L used</p>
                      </div>
                    </div>
                  ))
                )}
                <Button
                  variant="ghost"
                  className="w-full text-primary hover:bg-primary/10"
                  onClick={() => setActiveTab("history")}
                >
                  View All Rides
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4"
          >
            <div className="max-w-md mx-auto flex justify-around">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("dashboard")}
                className={activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Gauge className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "history" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("history")}
                className={activeTab === "history" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <History className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "alerts" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("alerts")}
                className={activeTab === "alerts" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </Button>
              <Button
                variant={activeTab === "map" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("map")}
                className={activeTab === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("settings")}
                className={activeTab === "settings" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );

  const HistoryView = () => (
    <ProtectedRoute>
      <div className="min-h-screen bg-background p-4 pb-20">
        <motion.div
          className="max-w-md mx-auto space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Ride History</h1>
              <p className="text-muted-foreground">Track your journey</p>
            </div>
            <Button variant="outline" size="sm" className="border-border bg-transparent">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </motion.div>

          {/* Weekly Overview Chart */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Weekly Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
                      <XAxis dataKey="day" stroke="#ffffff" fontSize={12} />
                      <YAxis stroke="#ffffff" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1e1e1e",
                          border: "1px solid #2e2e2e",
                          borderRadius: "8px",
                          color: "#ffffff",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="distance"
                        stroke="#00ff7f"
                        strokeWidth={2}
                        dot={{ fill: "#00ff7f", strokeWidth: 2, r: 4 }}
                        name="Distance (km)"
                      />
                      <Line
                        type="monotone"
                        dataKey="efficiency"
                        stroke="#00bfff"
                        strokeWidth={2}
                        dot={{ fill: "#00bfff", strokeWidth: 2, r: 4 }}
                        name="Efficiency (km/l)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Summary */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
            <Card className="bg-card border-border">
              <CardContent className="p-3 text-center">
                <p className="text-lg font-bold text-primary">155.6</p>
                <p className="text-xs text-muted-foreground">Total km</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 text-center">
                <p className="text-lg font-bold text-secondary">44.2</p>
                <p className="text-xs text-muted-foreground">Avg km/l</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-3 text-center">
                <p className="text-lg font-bold text-accent">5h 50m</p>
                <p className="text-xs text-muted-foreground">Total time</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Ride List */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">All Rides</h3>
            {loading ? (
              <div className="flex justify-center items-center h-32">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : recentRides.length === 0 ? (
              <Card className="bg-card border-border">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">No rides recorded yet</p>
                  <Button 
                    className="mt-4 bg-primary text-primary-foreground"
                    onClick={() => setActiveTab("map")}
                  >
                    Start Your First Ride
                  </Button>
                </CardContent>
              </Card>
            ) : (
              recentRides.map((ride) => (
                <motion.div
                  key={ride.id}
                  whileHover={cardHoverVariants.hover}
                  className="cursor-pointer"
                >
                  <Card className="bg-card border-border">
                    <CardContent className="p-4">
                      <div
                        className="flex items-center justify-between"
                        onClick={() => setExpandedRide(expandedRide === ride.id ? null : ride.id)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{ride.route}</p>
                            <p className="text-sm text-muted-foreground">{ride.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <p className="font-semibold text-primary">{ride.distance} km</p>
                            <p className="text-sm text-muted-foreground">{ride.duration}</p>
                          </div>
                          {expandedRide === ride.id ? (
                            <motion.div
                              initial={{ rotate: 0 }}
                              animate={{ rotate: 180 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            </motion.div>
                          ) : (
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                      </div>

                      {expandedRide === ride.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4 border-t border-border space-y-3"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Avg Speed</span>
                                <span className="text-sm font-medium text-secondary">{ride.avgSpeed} km/h</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Max Speed</span>
                                <span className="text-sm font-medium text-accent">{ride.maxSpeed} km/h</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Fuel Used</span>
                                <span className="text-sm font-medium text-foreground">{ride.fuel}L</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Efficiency</span>
                                <span className="text-sm font-medium text-primary">{ride.efficiency} km/l</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Weather</span>
                                <span className="text-sm font-medium text-foreground">{ride.weather}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-muted-foreground">Duration</span>
                                <span className="text-sm font-medium text-foreground">{ride.duration}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                          <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30">
                            {ride.efficiency > 45 ? "Efficient" : ride.efficiency > 40 ? "Good" : "Average"}
                          </Badge>
                          <Badge variant="outline" className="border-border text-muted-foreground">
                            {ride.weather}
                          </Badge>
                        </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4"
          >
            <div className="max-w-md mx-auto flex justify-around">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("dashboard")}
                className={activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Gauge className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "history" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("history")}
                className={activeTab === "history" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <History className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "alerts" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("alerts")}
                className={activeTab === "alerts" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </Button>
              <Button
                variant={activeTab === "map" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("map")}
                className={activeTab === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("settings")}
                className={activeTab === "settings" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );

  const AlertsView = () => (
    <ProtectedRoute>
      <div className="min-h-screen bg-background p-4 pb-20">
        <motion.div
          className="max-w-md mx-auto space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Fuel Alerts</h1>
              <p className="text-muted-foreground">Stay informed about your bike</p>
            </div>
            <div className="relative">
              <BellRing className="w-6 h-6 text-primary" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
          </motion.div>

          {/* Current Fuel Status */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Fuel className="w-5 h-5 text-secondary" />
                  Current Fuel Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Fuel Level</span>
                  <span className="text-2xl font-bold text-secondary">{metrics.fuelLevel}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className="bg-secondary h-3 rounded-full transition-all duration-500"
                    style={{ width: `${metrics.fuelLevel}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Range: 180 km</span>
                  <span className="text-primary">Good Level</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Alert Settings */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Alert Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">Low Fuel Threshold</span>
                      <span className="text-sm text-secondary">{alertSettings.lowFuelThreshold}%</span>
                    </div>
                    <Slider
                      value={[alertSettings.lowFuelThreshold]}
                      onValueChange={(value) => setAlertSettings({ ...alertSettings, lowFuelThreshold: value[0] })}
                      max={50}
                      min={10}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">Critical Fuel Threshold</span>
                      <span className="text-sm text-destructive">{alertSettings.criticalFuelThreshold}%</span>
                    </div>
                    <Slider
                      value={[alertSettings.criticalFuelThreshold]}
                      onValueChange={(value) => setAlertSettings({ ...alertSettings, criticalFuelThreshold: value[0] })}
                      max={25}
                      min={5}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {alertSettings.soundEnabled ? (
                        <Volume2 className="w-4 h-4 text-primary" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="text-sm font-medium text-foreground">Sound Alerts</span>
                    </div>
                    <Switch
                      checked={alertSettings.soundEnabled}
                      onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, soundEnabled: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Push Notifications</span>
                    </div>
                    <Switch
                      checked={alertSettings.pushNotifications}
                      onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, pushNotifications: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Vibration</span>
                    </div>
                    <Switch
                      checked={alertSettings.vibrationEnabled}
                      onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, vibrationEnabled: checked })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications List */}
          <motion.div variants={itemVariants} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Recent Notifications</h3>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                Mark All Read
              </Button>
            </div>

            {alerts.map((alert) => (
              <Card
                key={alert.id}
                className={`bg-card border-border border-l-4 ${getAlertBorderColor(alert.type)} ${!alert.isRead ? "bg-card/80" : ""}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-foreground">{alert.title}</p>
                        {!alert.isRead && <div className="w-2 h-2 bg-primary rounded-full"></div>}
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                      <div className="flex items-center justify-between pt-2">
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                        <Badge
                          variant={
                            alert.priority === "high"
                              ? "destructive"
                              : alert.priority === "medium"
                                ? "secondary"
                                : "outline"
                          }
                          className="text-xs"
                        >
                          {alert.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4"
          >
            <div className="max-w-md mx-auto flex justify-around">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("dashboard")}
                className={activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Gauge className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "history" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("history")}
                className={activeTab === "history" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <History className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "alerts" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("alerts")}
                className={activeTab === "alerts" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </Button>
              <Button
                variant={activeTab === "map" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("map")}
                className={activeTab === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("settings")}
                className={activeTab === "settings" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );

  const SettingsView = () => (
    <ProtectedRoute>
      <div className="min-h-screen bg-background p-4 pb-20">
        <motion.div
          className="max-w-md mx-auto space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Settings</h1>
              <p className="text-muted-foreground">Customize your experience</p>
            </div>
            <Button variant="outline" size="sm" className="border-border bg-transparent">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Profile Section */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary/30 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">RW</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Rider Name</p>
                    <p className="text-sm text-muted-foreground">Edit profile information</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Input placeholder="Bike Model" defaultValue="Yamaha FZ" className="bg-muted/50 border-border" />
                  <Input placeholder="License Plate" defaultValue="AB 12 CD 3456" className="bg-muted/50 border-border" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notification Settings */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive ride updates</p>
                    </div>
                  </div>
                  <Switch 
                    checked={alertSettings.pushNotifications}
                    onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, pushNotifications: checked })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Sound Alerts</p>
                      <p className="text-sm text-muted-foreground">Audio notifications</p>
                    </div>
                  </div>
                  <Switch 
                    checked={alertSettings.soundEnabled}
                    onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, soundEnabled: checked })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Vibration</p>
                      <p className="text-sm text-muted-foreground">Haptic feedback</p>
                    </div>
                  </div>
                  <Switch 
                    checked={alertSettings.vibrationEnabled}
                    onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, vibrationEnabled: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Alert Thresholds */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Alert Thresholds</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">Low Fuel Alert</span>
                    <span className="text-sm text-secondary">{alertSettings.lowFuelThreshold}%</span>
                  </div>
                  <Slider
                    value={[alertSettings.lowFuelThreshold]}
                    onValueChange={(value) => setAlertSettings({ ...alertSettings, lowFuelThreshold: value[0] })}
                    max={50}
                    min={10}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-foreground">Critical Fuel Alert</span>
                    <span className="text-sm text-destructive">{alertSettings.criticalFuelThreshold}%</span>
                  </div>
                  <Slider
                    value={[alertSettings.criticalFuelThreshold]}
                    onValueChange={(value) => setAlertSettings({ ...alertSettings, criticalFuelThreshold: value[0] })}
                    max={25}
                    min={5}
                    step={1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Units & Preferences */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Units & Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Distance Unit</p>
                    <p className="text-sm text-muted-foreground">Kilometers</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    Change
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Fuel Efficiency</p>
                    <p className="text-sm text-muted-foreground">km/L</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    Change
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Theme</p>
                    <p className="text-sm text-muted-foreground">Dark Mode</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    Change
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Danger Zone */}
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border border-destructive/50">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Delete Account</p>
                    <p className="text-sm text-muted-foreground">Permanently remove all data</p>
                  </div>
                  <Button variant="destructive" size="sm">
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            variants={itemVariants}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4"
          >
            <div className="max-w-md mx-auto flex justify-around">
              <Button
                variant={activeTab === "dashboard" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("dashboard")}
                className={activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Gauge className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "history" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("history")}
                className={activeTab === "history" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <History className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "alerts" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("alerts")}
                className={activeTab === "alerts" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <div className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
              </Button>
              <Button
                variant={activeTab === "map" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("map")}
                className={activeTab === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("settings")}
                className={activeTab === "settings" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );

  // Render the appropriate view based on activeTab
  switch (activeTab) {
    case "map":
      return <MapView />;
    case "dashboard":
      return <DashboardView />;
    case "history":
      return <HistoryView />;
    case "alerts":
      return <AlertsView />;
    case "settings":
      return <SettingsView />;
    default:
      return (
        <ProtectedRoute>
          <div className="min-h-screen bg-background p-4">
            <div className="max-w-md mx-auto text-center space-y-4">
              <h2 className="text-2xl font-bold text-primary capitalize">{activeTab}</h2>
              <p className="text-muted-foreground">This section is coming soon!</p>
              <Button onClick={() => setActiveTab("dashboard")} className="bg-primary text-primary-foreground">
                Back to Dashboard
              </Button>
            </div>
          </div>
        </ProtectedRoute>
      );
  }
}