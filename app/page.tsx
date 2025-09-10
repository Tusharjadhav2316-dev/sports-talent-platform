"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Activity,
  Target,
  Trophy,
  Users,
  Zap,
  Shield,
  Clock,
  Star,
  Play,
  Search,
  Camera,
  Video,
  Square,
  CheckCircle,
  AlertTriangle,
  Timer,
  TrendingUp,
  Award,
  BarChart3,
  Medal,
  ArrowUp,
  Share2,
  Download,
  Calendar,
  Flame,
  Crown,
  Wifi,
  WifiOff,
  Cloud,
  RefreshCw,
  Settings,
  Database,
  CloudOff,
  HardDrive,
  Trash2,
  Gift,
  LineChart,
  Brain,
  Gauge,
  RotateCcw,
  Smartphone,
  Eye,
  ArrowDown,
  Minus,
} from "lucide-react"

const fitnessTests = [
  {
    id: 1,
    name: "Push-up Test",
    category: "Strength",
    description: "Measure upper body strength and endurance",
    duration: "2 minutes",
    difficulty: "Beginner",
    equipment: "None",
    icon: "💪",
    estimatedTime: "5 min",
    participants: 1250,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Vertical Jump",
    category: "Power",
    description: "Assess explosive leg power and jumping ability",
    duration: "3 attempts",
    difficulty: "Intermediate",
    equipment: "Wall or measuring tape",
    icon: "🦘",
    estimatedTime: "8 min",
    participants: 980,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Sprint Test (40m)",
    category: "Speed",
    description: "Evaluate acceleration and maximum speed",
    duration: "Single sprint",
    difficulty: "Advanced",
    equipment: "Open space",
    icon: "⚡",
    estimatedTime: "10 min",
    participants: 750,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Sit-up Test",
    category: "Strength",
    description: "Core strength and muscular endurance assessment",
    duration: "1 minute",
    difficulty: "Beginner",
    equipment: "Mat (optional)",
    icon: "🏋️",
    estimatedTime: "4 min",
    participants: 1100,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Flexibility Test",
    category: "Flexibility",
    description: "Measure hamstring and lower back flexibility",
    duration: "3 attempts",
    difficulty: "Beginner",
    equipment: "Measuring box",
    icon: "🤸",
    estimatedTime: "6 min",
    participants: 890,
    rating: 4.5,
  },
  {
    id: 6,
    name: "Agility Ladder",
    category: "Agility",
    description: "Test coordination, speed, and footwork",
    duration: "3 rounds",
    difficulty: "Intermediate",
    equipment: "Agility ladder or markers",
    icon: "🪜",
    estimatedTime: "12 min",
    participants: 650,
    rating: 4.8,
  },
]

const categories = ["All", "Strength", "Power", "Speed", "Flexibility", "Agility", "Endurance"]

const generateMockResults = (testName: string, recordingTime: number) => {
  const baseResults = {
    "Push-up Test": {
      primaryMetric: { value: 28, unit: "reps", label: "Total Push-ups" },
      score: 85,
      grade: "A",
      percentile: 78,
      aiInsights: [
        "Excellent form maintained throughout most repetitions",
        "Slight elbow flare detected in final 30 seconds",
        "Consistent tempo - good muscular endurance",
      ],
      benchmarks: {
        excellent: 35,
        good: 25,
        average: 18,
        belowAverage: 12,
      },
      improvements: [
        "Focus on keeping elbows closer to body",
        "Work on core stability during descent",
        "Practice controlled breathing rhythm",
      ],
    },
    "Vertical Jump": {
      primaryMetric: { value: 24.5, unit: "inches", label: "Max Jump Height" },
      score: 92,
      grade: "A+",
      percentile: 88,
      aiInsights: [
        "Excellent explosive power demonstrated",
        "Perfect takeoff technique with minimal arm swing waste",
        "Landing mechanics show good control",
      ],
      benchmarks: {
        excellent: 28,
        good: 22,
        average: 18,
        belowAverage: 14,
      },
      improvements: [
        "Increase depth of pre-jump squat",
        "Work on ankle flexibility for better takeoff",
        "Practice plyometric exercises for power",
      ],
    },
    "Sprint Test (40m)": {
      primaryMetric: { value: 5.2, unit: "seconds", label: "Sprint Time" },
      score: 88,
      grade: "A",
      percentile: 82,
      aiInsights: [
        "Strong acceleration phase with good drive",
        "Maintained speed well through middle section",
        "Slight deceleration in final 10m detected",
      ],
      benchmarks: {
        excellent: 4.8,
        good: 5.4,
        average: 6.0,
        belowAverage: 6.8,
      },
      improvements: [
        "Work on maintaining speed in final phase",
        "Practice starting block technique",
        "Focus on arm drive coordination",
      ],
    },
  }

  return baseResults[testName as keyof typeof baseResults] || baseResults["Push-up Test"]
}

const mockUserData = {
  totalTests: 12,
  currentStreak: 5,
  totalPoints: 2450,
  rank: 23,
  level: 7,
  nextLevelPoints: 2800,
  recentTests: [
    { name: "Push-up Test", score: 85, date: "2024-01-15", improvement: "+5" },
    { name: "Vertical Jump", score: 92, date: "2024-01-12", improvement: "+8" },
    { name: "Sprint Test", score: 88, date: "2024-01-10", improvement: "+3" },
  ],
  achievements: [
    {
      id: 1,
      name: "First Steps",
      description: "Complete your first fitness test",
      icon: "🎯",
      unlocked: true,
      date: "2024-01-05",
    },
    {
      id: 2,
      name: "Consistency King",
      description: "Complete tests for 5 days in a row",
      icon: "🔥",
      unlocked: true,
      date: "2024-01-15",
    },
    {
      id: 3,
      name: "Strength Master",
      description: "Score 90+ on any strength test",
      icon: "💪",
      unlocked: true,
      date: "2024-01-12",
    },
    {
      id: 4,
      name: "Speed Demon",
      description: "Score 85+ on any speed test",
      icon: "⚡",
      unlocked: true,
      date: "2024-01-10",
    },
    { id: 5, name: "Perfect Form", description: "Get perfect AI form analysis", icon: "✨", unlocked: false },
    { id: 6, name: "Century Club", description: "Complete 100 total tests", icon: "💯", unlocked: false },
  ],
  weeklyProgress: [
    { day: "Mon", tests: 2, points: 180 },
    { day: "Tue", tests: 1, points: 85 },
    { day: "Wed", tests: 3, points: 265 },
    { day: "Thu", tests: 0, points: 0 },
    { day: "Fri", tests: 2, points: 190 },
    { day: "Sat", tests: 1, points: 92 },
    { day: "Sun", tests: 2, points: 175 },
  ],
  leaderboard: [
    { rank: 1, name: "Alex Chen", points: 3250, avatar: "🏆" },
    { rank: 2, name: "Sarah Kumar", points: 3100, avatar: "🥈" },
    { rank: 3, name: "Mike Johnson", points: 2980, avatar: "🥉" },
    { rank: 4, name: "Emma Wilson", points: 2850, avatar: "⭐" },
    { rank: 5, name: "David Lee", points: 2720, avatar: "🌟" },
    { rank: 23, name: "You", points: 2450, avatar: "👤", isCurrentUser: true },
  ],
}

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [userRole, setUserRole] = useState<"athlete" | "coach" | "official" | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [showTestSelection, setShowTestSelection] = useState(false)
  const [selectedTest, setSelectedTest] = useState<(typeof fitnessTests)[0] | null>(null)
  const [testPhase, setTestPhase] = useState<"preparation" | "setup" | "recording" | "completed" | "results">(
    "preparation",
  )
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [currentInstruction, setCurrentInstruction] = useState(0)
  const [testResults, setTestResults] = useState<any>(null)
  const [showPerformance, setShowPerformance] = useState(false)
  const [showCoachDashboard, setShowCoachDashboard] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [syncStatus, setSyncStatus] = useState<"synced" | "syncing" | "pending" | "error">("synced")
  const [offlineData, setOfflineData] = useState<any[]>([])
  const [showDataManagement, setShowDataManagement] = useState(false)
  const [storageUsed, setStorageUsed] = useState(0)
  const [pendingSyncCount, setPendingSyncCount] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)

  const mockAthletes = [
    {
      id: 1,
      name: "Rahul Sharma",
      age: 22,
      sport: "Cricket",
      lastTest: "2024-01-15",
      overallScore: 85,
      testsCompleted: 12,
      status: "Active",
      recentTests: [
        { name: "Push-ups", score: 88, date: "2024-01-15" },
        { name: "Sprint 100m", score: 82, date: "2024-01-10" },
        { name: "Vertical Jump", score: 90, date: "2024-01-08" },
      ],
    },
    {
      id: 2,
      name: "Priya Patel",
      age: 19,
      sport: "Athletics",
      lastTest: "2024-01-14",
      overallScore: 92,
      testsCompleted: 18,
      status: "Active",
      recentTests: [
        { name: "Plank Hold", score: 95, date: "2024-01-14" },
        { name: "Sprint 100m", score: 89, date: "2024-01-12" },
        { name: "Sit-ups", score: 92, date: "2024-01-09" },
      ],
    },
    {
      id: 3,
      name: "Arjun Singh",
      age: 24,
      sport: "Football",
      lastTest: "2024-01-13",
      overallScore: 78,
      testsCompleted: 8,
      status: "Needs Attention",
      recentTests: [
        { name: "Push-ups", score: 75, date: "2024-01-13" },
        { name: "Vertical Jump", score: 80, date: "2024-01-11" },
        { name: "Plank Hold", score: 79, date: "2024-01-07" },
      ],
    },
  ]

  const getTestInstructions = (testName: string) => {
    const instructions = {
      "Push-up Test": [
        "Position your phone 3-4 feet away at chest level",
        "Ensure your full body is visible in the frame",
        "Start in plank position with hands shoulder-width apart",
        "Lower your body until chest nearly touches the ground",
        "Push back up to starting position - that's one rep",
        "Maintain straight body line throughout the movement",
      ],
      "Vertical Jump": [
        "Place your phone 6-8 feet away at waist level",
        "Stand sideways to the camera for best angle",
        "Mark your reach height on the wall first",
        "Jump as high as possible, touching the wall at peak",
        "Land softly and safely",
        "You'll have 3 attempts - we'll record the best one",
      ],
      "Sprint Test (40m)": [
        "Set your phone at the finish line, 40m away",
        "Ensure the entire sprint path is visible",
        "Start in a ready position behind the start line",
        "Sprint at maximum speed to the finish",
        "Don't slow down until you pass the camera",
        "AI will track your time automatically",
      ],
    }
    return instructions[testName as keyof typeof instructions] || []
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: true,
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error("Camera access denied:", error)
    }
  }

  const startRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    setTestPhase("recording")
  }

  const stopRecording = () => {
    setIsRecording(false)
    setTestPhase("completed")

    if (selectedTest) {
      const testData = {
        type: "test_recording",
        testName: selectedTest.name,
        duration: recordingTime,
        testId: selectedTest.id,
        category: selectedTest.category,
      }
      saveOfflineData(testData)
    }
  }

  const viewResults = () => {
    if (selectedTest) {
      const results = generateMockResults(selectedTest.name, recordingTime)
      setTestResults(results)
      setTestPhase("results")
    }
  }

  const resetTest = () => {
    setTestPhase("preparation")
    setCurrentInstruction(0)
    setRecordingTime(0)
    setIsRecording(false)
    setTestResults(null)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getPerformanceTrend = (score: number) => {
    if (score >= 90) return { icon: ArrowUp, color: "text-green-500", label: "Excellent" }
    if (score >= 75) return { icon: ArrowUp, color: "text-blue-500", label: "Good" }
    if (score >= 60) return { icon: Minus, color: "text-yellow-500", label: "Average" }
    return { icon: ArrowDown, color: "text-red-500", label: "Needs Work" }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAuthenticated(true)
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAuthenticated(true)
  }

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const filteredTests = fitnessTests.filter((test) => {
    const matchesCategory = selectedCategory === "All" || test.category === selectedCategory
    const matchesSearch =
      test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 border-green-200"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Advanced":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const onboardingSteps = [
    {
      title: "Welcome to SportsTech AI",
      description: "Your AI-powered fitness assessment platform",
      icon: <Activity className="h-8 w-8 text-primary" />,
    },
    {
      title: "Choose Your Role",
      description: "Select how you'll be using the platform",
      icon: <Users className="h-8 w-8 text-primary" />,
    },
    {
      title: "Setup Complete",
      description: "You're ready to start your fitness journey",
      icon: <Trophy className="h-8 w-8 text-primary" />,
    },
  ]

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      syncOfflineData()
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    loadOfflineData()
    calculateStorageUsage()

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const loadOfflineData = () => {
    try {
      const stored = localStorage.getItem("sportstech_offline_data")
      if (stored) {
        const data = JSON.parse(stored)
        setOfflineData(data)
        setPendingSyncCount(data.filter((item: any) => !item.synced).length)
      }
    } catch (error) {
      console.error("Failed to load offline data:", error)
    }
  }

  const saveOfflineData = (newData: any) => {
    try {
      const timestamp = new Date().toISOString()
      const dataWithMeta = {
        ...newData,
        id: Date.now(),
        timestamp,
        synced: false,
        offline: !isOnline,
      }

      const updatedData = [...offlineData, dataWithMeta]
      setOfflineData(updatedData)
      localStorage.setItem("sportstech_offline_data", JSON.stringify(updatedData))
      setPendingSyncCount(updatedData.filter((item) => !item.synced).length)
      calculateStorageUsage()

      if (isOnline) {
        syncOfflineData()
      }
    } catch (error) {
      console.error("Failed to save offline data:", error)
    }
  }

  const syncOfflineData = async () => {
    if (!isOnline || pendingSyncCount === 0) return

    setSyncStatus("syncing")

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const updatedData = offlineData.map((item) => ({
        ...item,
        synced: true,
      }))

      setOfflineData(updatedData)
      localStorage.setItem("sportstech_offline_data", JSON.stringify(updatedData))
      setPendingSyncCount(0)
      setSyncStatus("synced")
    } catch (error) {
      console.error("Sync failed:", error)
      setSyncStatus("error")
    }
  }

  const calculateStorageUsage = () => {
    try {
      const data = localStorage.getItem("sportstech_offline_data")
      const sizeInBytes = new Blob([data || ""]).size
      const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2)
      setStorageUsed(Number.parseFloat(sizeInMB))
    } catch (error) {
      console.error("Failed to calculate storage:", error)
    }
  }

  const clearOfflineData = () => {
    try {
      localStorage.removeItem("sportstech_offline_data")
      setOfflineData([])
      setPendingSyncCount(0)
      setStorageUsed(0)
      setSyncStatus("synced")
    } catch (error) {
      console.error("Failed to clear offline data:", error)
    }
  }

  const exportOfflineData = () => {
    try {
      const dataStr = JSON.stringify(offlineData, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement("a")
      link.href = url
      link.download = `sportstech_data_${new Date().toISOString().split("T")[0]}.json`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to export data:", error)
    }
  }

  if (isAuthenticated && currentStep < onboardingSteps.length - 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">{onboardingSteps[currentStep].icon}</div>
            <CardTitle className="text-2xl font-bold text-balance">{onboardingSteps[currentStep].title}</CardTitle>
            <CardDescription className="text-pretty">{onboardingSteps[currentStep].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentStep === 1 && (
              <div className="grid grid-cols-1 gap-3">
                <Button
                  variant="outline"
                  className="h-auto p-4 text-left bg-transparent"
                  onClick={() => setUserRole("athlete")}
                >
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium">Athlete</div>
                      <div className="text-sm text-muted-foreground">Take fitness tests and track progress</div>
                    </div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto p-4 text-left bg-transparent"
                  onClick={() => setUserRole("coach")}
                >
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium">Coach</div>
                      <div className="text-sm text-muted-foreground">Monitor and guide athlete performance</div>
                    </div>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto p-4 text-left bg-transparent"
                  onClick={() => setUserRole("official")}
                >
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium">SAI Official</div>
                      <div className="text-sm text-muted-foreground">Review and validate assessments</div>
                    </div>
                  </div>
                </Button>
              </div>
            )}

            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                {onboardingSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 w-8 rounded-full transition-colors ${
                      index <= currentStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <Button onClick={() => setCurrentStep(currentStep + 1)} disabled={currentStep === 1 && !userRole}>
                {currentStep === onboardingSteps.length - 2 ? "Get Started" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isAuthenticated) {
    if (showDataManagement) {
      return (
        <div className="min-h-screen bg-background">
          <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowDataManagement(false)} className="mr-2">
                    ← Back
                  </Button>
                  <Database className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">Data Management</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
                    {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                    {isOnline ? "Online" : "Offline"}
                  </Badge>
                  <Badge
                    variant={syncStatus === "synced" ? "default" : syncStatus === "error" ? "destructive" : "secondary"}
                    className="gap-1"
                  >
                    {syncStatus === "syncing" ? (
                      <RefreshCw className="h-3 w-3 animate-spin" />
                    ) : syncStatus === "synced" ? (
                      <Cloud className="h-3 w-3" />
                    ) : syncStatus === "error" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <CloudOff className="h-3 w-3" />
                    )}
                    {syncStatus === "syncing"
                      ? "Syncing"
                      : syncStatus === "synced"
                        ? "Synced"
                        : syncStatus === "error"
                          ? "Sync Error"
                          : "Pending"}
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          <main className="container mx-auto px-4 py-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <HardDrive className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">{storageUsed}</div>
                    <div className="text-xs text-muted-foreground">MB Used</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Database className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{offlineData.length}</div>
                    <div className="text-xs text-muted-foreground">Total Records</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CloudOff className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{pendingSyncCount}</div>
                    <div className="text-xs text-muted-foreground">Pending Sync</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Cloud className="h-6 w-6 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{offlineData.filter((item) => item.synced).length}</div>
                    <div className="text-xs text-muted-foreground">Synced</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RefreshCw className="h-5 w-5 text-primary" />
                    Sync Status
                  </CardTitle>
                  <CardDescription>Manage your offline data and synchronization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {isOnline ? (
                        <Wifi className="h-5 w-5 text-green-500" />
                      ) : (
                        <WifiOff className="h-5 w-5 text-red-500" />
                      )}
                      <div>
                        <div className="font-medium">Connection Status</div>
                        <div className="text-sm text-muted-foreground">
                          {isOnline ? "Connected to internet" : "Working offline"}
                        </div>
                      </div>
                    </div>
                    <Badge variant={isOnline ? "default" : "secondary"}>{isOnline ? "Online" : "Offline"}</Badge>
                  </div>

                  {pendingSyncCount > 0 && (
                    <Alert>
                      <CloudOff className="h-4 w-4" />
                      <AlertDescription>
                        You have {pendingSyncCount} items waiting to sync.
                        {isOnline ? " Sync will happen automatically." : " Connect to internet to sync."}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex gap-2">
                    <Button
                      onClick={syncOfflineData}
                      disabled={!isOnline || pendingSyncCount === 0 || syncStatus === "syncing"}
                      className="gap-2"
                    >
                      {syncStatus === "syncing" ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                      ) : (
                        <Cloud className="h-4 w-4" />
                      )}
                      {syncStatus === "syncing" ? "Syncing..." : "Sync Now"}
                    </Button>
                    <Button variant="outline" onClick={exportOfflineData} className="gap-2 bg-transparent">
                      <Download className="h-4 w-4" />
                      Export Data
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-primary" />
                    Offline Data Records
                  </CardTitle>
                  <CardDescription>View and manage your locally stored data</CardDescription>
                </CardHeader>
                <CardContent>
                  {offlineData.length === 0 ? (
                    <div className="text-center py-8">
                      <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No offline data</h3>
                      <p className="text-muted-foreground">Your test data will appear here when working offline</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {offlineData
                        .slice()
                        .reverse()
                        .map((item, index) => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-3 h-3 rounded-full ${item.synced ? "bg-green-500" : "bg-orange-500"}`}
                              ></div>
                              <div>
                                <div className="font-medium">
                                  {item.type === "test_recording" ? `${item.testName} Test` : "Data Record"}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {new Date(item.timestamp).toLocaleString()}
                                  {item.offline && <span className="ml-2 text-orange-600">(Recorded Offline)</span>}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={item.synced ? "default" : "secondary"} className="text-xs">
                                {item.synced ? "Synced" : "Pending"}
                              </Badge>
                              {item.duration && (
                                <Badge variant="outline" className="text-xs">
                                  {Math.floor(item.duration / 60)}:{(item.duration % 60).toString().padStart(2, "0")}
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    Data Management
                  </CardTitle>
                  <CardDescription>Manage your local storage and data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Warning:</strong> Clearing offline data will permanently delete all locally stored
                      information. Make sure your data is synced before clearing.
                    </AlertDescription>
                  </Alert>

                  <div className="flex gap-2">
                    <Button
                      variant="destructive"
                      onClick={clearOfflineData}
                      disabled={pendingSyncCount > 0}
                      className="gap-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      Clear All Data
                    </Button>
                    <Button variant="outline" onClick={exportOfflineData} className="gap-2 bg-transparent">
                      <Download className="h-4 w-4" />
                      Backup Data
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      )
    }

    if (showPerformance) {
      return (
        <div className="min-h-screen bg-background">
          <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowPerformance(false)} className="mr-2">
                    ← Back
                  </Button>
                  <BarChart3 className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">Performance Dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <Flame className="h-3 w-3" />
                    {mockUserData.currentStreak} day streak
                  </Badge>
                  <Badge variant="secondary" className="gap-1">
                    <Crown className="h-3 w-3" />
                    Level {mockUserData.level}
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          <main className="container mx-auto px-4 py-6">
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Target className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">{mockUserData.totalTests}</div>
                    <div className="text-xs text-muted-foreground">Tests Completed</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Trophy className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {mockUserData.achievements.filter((a) => a.unlocked).length}
                    </div>
                    <div className="text-xs text-muted-foreground">Achievements</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Flame className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{mockUserData.currentStreak}</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Star className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">{mockUserData.totalPoints.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Total Points</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Medal className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">#{mockUserData.rank}</div>
                    <div className="text-xs text-muted-foreground">Global Rank</div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-primary" />
                      Level Progress
                    </CardTitle>
                    <CardDescription>
                      Level {mockUserData.level} • {mockUserData.nextLevelPoints - mockUserData.totalPoints} points to
                      next level
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Level {mockUserData.level}</span>
                        <span>Level {mockUserData.level + 1}</span>
                      </div>
                      <Progress
                        value={(mockUserData.totalPoints / mockUserData.nextLevelPoints) * 100}
                        className="h-3"
                      />
                      <div className="text-center text-sm text-muted-foreground">
                        {mockUserData.totalPoints.toLocaleString()} / {mockUserData.nextLevelPoints.toLocaleString()}{" "}
                        points
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-2 p-4 bg-primary/5 rounded-lg">
                      <Gift className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">Next reward: Premium Badge</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Weekly Activity
                    </CardTitle>
                    <CardDescription>Your training consistency this week</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2">
                      {mockUserData.weeklyProgress.map((day, index) => (
                        <div key={index} className="text-center">
                          <div className="text-xs text-muted-foreground mb-2">{day.day}</div>
                          <div
                            className={`h-12 rounded-lg flex items-center justify-center text-xs font-medium ${
                              day.tests > 0 ? "bg-primary text-primary-foreground" : "bg-muted"
                            }`}
                          >
                            {day.tests > 0 ? day.tests : "-"}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {day.points > 0 ? `${day.points}pt` : ""}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="h-5 w-5 text-primary" />
                    Recent Performance
                  </CardTitle>
                  <CardDescription>Your latest test results and improvements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockUserData.recentTests.map((test, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Activity className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium">{test.name}</div>
                            <div className="text-sm text-muted-foreground">{test.date}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{test.score}</div>
                          <div className="text-sm text-green-600 font-medium">{test.improvement}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Achievements
                  </CardTitle>
                  <CardDescription>Unlock badges by completing challenges</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockUserData.achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`p-4 rounded-lg border transition-all ${
                          achievement.unlocked
                            ? "bg-primary/5 border-primary/20"
                            : "bg-muted/30 border-muted opacity-60"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="text-2xl">{achievement.icon}</div>
                          <div className="flex-1">
                            <div className="font-medium">{achievement.name}</div>
                            {achievement.unlocked && achievement.date && (
                              <div className="text-xs text-muted-foreground">Unlocked {achievement.date}</div>
                            )}
                          </div>
                          {achievement.unlocked && <CheckCircle className="h-5 w-5 text-green-500" />}
                        </div>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    Global Leaderboard
                  </CardTitle>
                  <CardDescription>See how you rank against other athletes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {mockUserData.leaderboard.map((user, index) => (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          user.isCurrentUser ? "bg-primary/10 border border-primary/20" : "bg-muted/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              user.rank <= 3 ? "bg-yellow-100 text-yellow-800" : "bg-muted"
                            }`}
                          >
                            {user.rank <= 3 ? user.avatar : user.rank}
                          </div>
                          <div>
                            <div className={`font-medium ${user.isCurrentUser ? "text-primary" : ""}`}>{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.points.toLocaleString()} points</div>
                          </div>
                        </div>
                        {user.isCurrentUser && <Badge variant="secondary">You</Badge>}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      )
    }

    if (selectedTest) {
      const instructions = getTestInstructions(selectedTest.name)

      if (testPhase === "results" && testResults) {
        const trend = getPerformanceTrend(testResults.score)
        const TrendIcon = trend.icon

        return (
          <div className="min-h-screen bg-background">
            <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedTest(null)} className="mr-2">
                      ← Back to Dashboard
                    </Button>
                    <Brain className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">AI Analysis Results</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Share2 className="h-3 w-3" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Download className="h-3 w-3" />
                      Export
                    </Button>
                  </div>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-6">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className="text-3xl">{selectedTest.icon}</div>
                    <h1 className="text-3xl font-bold text-balance">{selectedTest.name} Results</h1>
                  </div>
                  <p className="text-muted-foreground text-pretty">
                    AI-powered analysis of your performance with personalized insights
                  </p>
                </div>

                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">{testResults.score}</div>
                        <div className="text-sm text-muted-foreground">Overall Score</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <div className={`text-3xl font-bold ${trend.color}`}>{testResults.grade}</div>
                          <TrendIcon className={`h-6 w-6 ${trend.color}`} />
                        </div>
                        <div className="text-sm text-muted-foreground">Performance Grade</div>
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">{testResults.percentile}th</div>
                        <div className="text-sm text-muted-foreground">Percentile</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gauge className="h-5 w-5 text-primary" />
                        Primary Result
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-6 bg-muted/50 rounded-lg">
                        <div className="text-3xl font-bold text-primary mb-2">
                          {testResults.primaryMetric.value} {testResults.primaryMetric.unit}
                        </div>
                        <div className="text-sm text-muted-foreground">{testResults.primaryMetric.label}</div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Your Result</span>
                          <span className="font-medium">
                            {testResults.primaryMetric.value} {testResults.primaryMetric.unit}
                          </span>
                        </div>
                        <Progress
                          value={(testResults.primaryMetric.value / testResults.benchmarks.excellent) * 100}
                          className="h-2"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-primary" />
                        Performance Benchmarks
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(testResults.benchmarks).map(([level, value]) => (
                        <div key={level} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                level === "excellent"
                                  ? "bg-green-500"
                                  : level === "good"
                                    ? "bg-blue-500"
                                    : level === "average"
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                              }`}
                            ></div>
                            <span className="capitalize font-medium">{level.replace(/([A-Z])/g, " $1")}</span>
                          </div>
                          <span className="text-sm font-mono">
                            {value} {testResults.primaryMetric.unit}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      AI Performance Analysis
                    </CardTitle>
                    <CardDescription>
                      Advanced computer vision analysis of your technique and performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {testResults.aiInsights.map((insight: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10"
                      >
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-pretty">{insight}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Personalized Improvement Plan
                    </CardTitle>
                    <CardDescription>AI-generated recommendations to enhance your performance</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {testResults.improvements.map((improvement: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-accent/5 rounded-lg border border-accent/10"
                      >
                        <Target className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-pretty">{improvement}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      Test Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                        <div className="font-medium">{formatTime(recordingTime)}</div>
                        <div className="text-muted-foreground">Duration</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Shield className="h-4 w-4 mx-auto mb-1 text-green-500" />
                        <div className="font-medium">Verified</div>
                        <div className="text-muted-foreground">AI Validated</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Badge className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                        <div className="font-medium">{selectedTest.difficulty}</div>
                        <div className="text-muted-foreground">Difficulty</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Trophy className="h-4 w-4 mx-auto mb-1 text-yellow-500" />
                        <div className="font-medium">+{testResults.score}</div>
                        <div className="text-muted-foreground">Points Earned</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={resetTest} className="flex-1 gap-2 bg-transparent">
                    <RotateCcw className="h-4 w-4" />
                    Retake Test
                  </Button>
                  <Button onClick={() => setSelectedTest(null)} className="flex-1 gap-2">
                    <Medal className="h-4 w-4" />
                    Back to Dashboard
                  </Button>
                </div>
              </div>
            </main>
          </div>
        )
      }

      if (testPhase === "preparation") {
        return (
          <div className="min-h-screen bg-background">
            <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedTest(null)} className="mr-2">
                      ← Back
                    </Button>
                    <div className="text-xl">{selectedTest.icon}</div>
                    <span className="font-bold text-lg">{selectedTest.name}</span>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Timer className="h-3 w-3" />
                    {selectedTest.estimatedTime}
                  </Badge>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-2xl font-bold text-balance">Test Preparation</h1>
                  <p className="text-muted-foreground text-pretty">Follow these steps to ensure accurate results</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      Equipment Check
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Smartphone className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-medium">Phone Ready</div>
                          <div className="text-sm text-muted-foreground">Fully charged & stable</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Target className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-medium">Space Clear</div>
                          <div className="text-sm text-muted-foreground">
                            {selectedTest.equipment === "None" ? "No equipment needed" : selectedTest.equipment}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5 text-primary" />
                      Setup Instructions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {instructions.map((instruction, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <p className="text-sm text-pretty">{instruction}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Safety First:</strong> Ensure you have adequate space and won't hit any objects during the
                    test. Stop immediately if you feel any pain or discomfort.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setSelectedTest(null)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={() => setTestPhase("setup")} className="flex-1 gap-2">
                    <Camera className="h-4 w-4" />
                    Setup Camera
                  </Button>
                </div>
              </div>
            </main>
          </div>
        )
      }

      if (testPhase === "setup") {
        return (
          <div className="min-h-screen bg-background">
            <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setTestPhase("preparation")} className="mr-2">
                      ← Back
                    </Button>
                    <Video className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">Camera Setup</span>
                  </div>
                  <Badge variant="secondary">Step 2 of 3</Badge>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <h1 className="text-2xl font-bold text-balance">Position Your Camera</h1>
                  <p className="text-muted-foreground text-pretty">
                    Adjust your phone position for optimal AI analysis
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Good lighting</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Full body visible</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Stable position</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Clear background</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    AI pose detection is active. Make sure your entire body is visible in the frame and you're in good
                    lighting conditions.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setTestPhase("preparation")} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={startCamera} variant="outline" className="flex-1 gap-2 bg-transparent">
                    <Camera className="h-4 w-4" />
                    Test Camera
                  </Button>
                  <Button onClick={startRecording} className="flex-1 gap-2">
                    <Play className="h-4 w-4" />
                    Start Test
                  </Button>
                </div>
              </div>
            </main>
          </div>
        )
      }

      if (testPhase === "recording") {
        return (
          <div className="min-h-screen bg-background">
            <header className="border-b bg-red-500/10 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-bold text-lg text-red-600">RECORDING</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="gap-1">
                      <Timer className="h-3 w-3" />
                      {formatTime(recordingTime)}
                    </Badge>
                  </div>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="aspect-video bg-black rounded-lg flex items-center justify-center mb-4 relative">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                        REC {formatTime(recordingTime)}
                      </div>
                    </div>

                    <div className="text-center space-y-4">
                      <h2 className="text-xl font-semibold">Performing {selectedTest.name}</h2>
                      <p className="text-muted-foreground">AI is analyzing your movement in real-time</p>

                      <div className="flex justify-center gap-4">
                        <Button onClick={stopRecording} size="lg" className="gap-2">
                          <Square className="h-4 w-4" />
                          Stop Recording
                        </Button>
                        <Button onClick={resetTest} variant="outline" size="lg" className="gap-2 bg-transparent">
                          <RotateCcw className="h-4 w-4" />
                          Restart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Zap className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">AI Analysis Active</div>
                        <div className="text-sm text-muted-foreground">
                          Tracking form, counting reps, and measuring performance
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </main>
          </div>
        )
      }

      if (testPhase === "completed") {
        return (
          <div className="min-h-screen bg-background">
            <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="font-bold text-lg">Test Complete</span>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Trophy className="h-3 w-3" />
                    Analyzed
                  </Badge>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <div className="text-4xl mb-4">🎉</div>
                  <h1 className="text-2xl font-bold text-balance">Great Job!</h1>
                  <p className="text-muted-foreground text-pretty">
                    Your {selectedTest.name} has been recorded and analyzed
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Test Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{formatTime(recordingTime)}</div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">✓</div>
                        <div className="text-sm text-muted-foreground">AI Verified</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your test data has been securely saved and will be available in your performance dashboard. Results
                    are being processed and will be ready shortly.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={resetTest} className="flex-1 gap-2 bg-transparent">
                    <RotateCcw className="h-4 w-4" />
                    Retake Test
                  </Button>
                  <Button onClick={viewResults} className="flex-1 gap-2">
                    <Brain className="h-4 w-4" />
                    View AI Analysis
                  </Button>
                </div>
              </div>
            </main>
          </div>
        )
      }
    }

    if (showTestSelection) {
      return (
        <div className="min-h-screen bg-background">
          <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowTestSelection(false)} className="mr-2">
                    ← Back
                  </Button>
                  <Activity className="h-6 w-6 text-primary" />
                  <span className="font-bold text-lg">Test Selection</span>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <Zap className="h-3 w-3" />
                  AI Powered
                </Badge>
              </div>
            </div>
          </header>

          <main className="container mx-auto px-4 py-6">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search fitness tests..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="whitespace-nowrap"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTests.map((test) => (
                  <Card key={test.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{test.icon}</div>
                          <div>
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {test.name}
                            </CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className={getDifficultyColor(test.difficulty)}>
                                {test.difficulty}
                              </Badge>
                              <Badge variant="secondary">{test.category}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-pretty">{test.description}</CardDescription>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{test.estimatedTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{test.participants.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span>{test.rating}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-muted-foreground" />
                          <span>{test.duration}</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Button
                          className="w-full gap-2 group-hover:bg-primary/90 transition-colors"
                          onClick={() => setSelectedTest(test)}
                        >
                          <Play className="h-4 w-4" />
                          Start Test
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredTests.length === 0 && (
                <div className="text-center py-12">
                  <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No tests found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </main>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">SportsTech AI</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowDataManagement(true)} className="gap-2">
                  <Database className="h-4 w-4" />
                  Data
                  {pendingSyncCount > 0 && (
                    <Badge variant="secondary" className="ml-1 px-1 py-0 text-xs">
                      {pendingSyncCount}
                    </Badge>
                  )}
                </Button>
                <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
                  {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                  {isOnline ? "Online" : "Offline"}
                </Badge>
                {(userRole === "coach" || userRole === "official") && (
                  <Button variant="outline" size="sm" onClick={() => setShowCoachDashboard(true)} className="gap-2">
                    <Users className="h-4 w-4" />
                    {userRole === "official" ? "Official Dashboard" : "Coach Dashboard"}
                  </Button>
                )}
                <Badge variant="secondary" className="gap-1">
                  <Zap className="h-3 w-3" />
                  AI Powered
                </Badge>
              </div>
            </div>
          </div>
        </header>

        {!isOnline && (
          <div className="bg-orange-500/10 border-b border-orange-500/20">
            <div className="container mx-auto px-4 py-2">
              <div className="flex items-center justify-center gap-2 text-sm">
                <WifiOff className="h-4 w-4 text-orange-600" />
                <span className="text-orange-800">
                  Working offline - Your data will sync when connection is restored
                </span>
                {pendingSyncCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {pendingSyncCount} pending
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}

        <main className="container mx-auto px-4 py-6">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-balance">
                {userRole === "coach"
                  ? "Coach Dashboard"
                  : userRole === "official"
                    ? "Official Portal"
                    : "Welcome to Your Fitness Journey"}
              </h1>
              <p className="text-muted-foreground text-pretty">
                {userRole === "coach"
                  ? "Monitor and guide your athletes' performance"
                  : userRole === "official"
                    ? "Review and validate athlete assessments"
                    : "AI-powered assessments to unlock your athletic potential"}
              </p>
            </div>

            {userRole === "athlete" && (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowPerformance(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockUserData.totalTests}</div>
                      <div className="text-sm text-muted-foreground">Tests Completed</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowPerformance(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">
                        {mockUserData.achievements.filter((a) => a.unlocked).length}
                      </div>
                      <div className="text-sm text-muted-foreground">Achievements</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowPerformance(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Flame className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockUserData.currentStreak}</div>
                      <div className="text-sm text-muted-foreground">Day Streak</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowPerformance(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Medal className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">#{mockUserData.rank}</div>
                      <div className="text-sm text-muted-foreground">Global Rank</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-xl font-semibold mb-1">Level {mockUserData.level}</h2>
                        <p className="text-muted-foreground text-sm">
                          {mockUserData.nextLevelPoints - mockUserData.totalPoints} points to next level
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{mockUserData.totalPoints}</div>
                        <div className="text-sm text-muted-foreground">Total Points</div>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 mb-4">
                      <div
                        className="bg-primary h-3 rounded-full transition-all duration-300"
                        style={{
                          width: `${(mockUserData.totalPoints / mockUserData.nextLevelPoints) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <Button onClick={() => setShowTestSelection(true)} className="w-full">
                      <Play className="h-4 w-4 mr-2" />
                      Start New Assessment
                    </Button>
                  </CardContent>
                </Card>
              </>
            )}

            {(userRole === "coach" || userRole === "official") && (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowCoachDashboard(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockAthletes.length}</div>
                      <div className="text-sm text-muted-foreground">Active Athletes</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowCoachDashboard(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <Target className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">
                        {mockAthletes.reduce((sum, athlete) => sum + athlete.testsCompleted, 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Tests</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowCoachDashboard(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">
                        {Math.round(
                          mockAthletes.reduce((sum, athlete) => sum + athlete.overallScore, 0) / mockAthletes.length,
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Performance</div>
                    </CardContent>
                  </Card>
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setShowCoachDashboard(true)}
                  >
                    <CardContent className="p-4 text-center">
                      <AlertTriangle className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">
                        {mockAthletes.filter((athlete) => athlete.status === "Needs Attention").length}
                      </div>
                      <div className="text-sm text-muted-foreground">Need Attention</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-xl font-semibold mb-1">
                          {userRole === "official" ? "Official Tools" : "Coach Tools"}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          Access comprehensive athlete management and analytics
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export Reports
                        </Button>
                        <Button onClick={() => setShowCoachDashboard(true)}>
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Full Dashboard
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Popular Tests</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fitnessTests.slice(0, 4).map((test) => (
                  <Card key={test.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-xl">{test.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-medium">{test.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {test.category} • {test.estimatedTime}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>{test.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-3 bg-primary/10 rounded-full">
              <Activity className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-balance">SportsTech AI</CardTitle>
            <CardDescription className="text-pretty">AI-powered sports talent assessment platform</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="athlete@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full">
                  Sign In
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="athlete@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input id="signup-password" type="password" required />
                </div>
                <Button type="submit" className="w-full">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center text-sm text-muted-foreground">Trusted by Sports Authority of India</div>
        </CardContent>
      </Card>
    </div>
  )
}
