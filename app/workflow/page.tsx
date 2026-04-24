"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const WORKFLOW_PASSWORD = "gymowner123" // Hardcoded for now

const dietPlan = {
  title: "General Diet Plan",
  meals: [
    {
      time: "Breakfast (7:00 AM)",
      items: ["Oatmeal with fruits", "Greek yogurt", "Whole grain toast", "Eggs"],
      calories: "~400-500 kcal"
    },
    {
      time: "Mid-Morning Snack (10:00 AM)",
      items: ["Apple with almonds", "Protein shake", "Banana"],
      calories: "~200-250 kcal"
    },
    {
      time: "Lunch (1:00 PM)",
      items: ["Grilled chicken salad", "Brown rice", "Vegetables", "Quinoa"],
      calories: "~500-600 kcal"
    },
    {
      time: "Evening Snack (4:00 PM)",
      items: ["Cottage cheese", "Mixed nuts", "Fruit smoothie"],
      calories: "~200-250 kcal"
    },
    {
      time: "Dinner (7:00 PM)",
      items: ["Fish or tofu", "Sweet potatoes", "Green vegetables", "Whole grains"],
      calories: "~500-600 kcal"
    }
  ]
}

const workoutPlan = {
  title: "Weekly Workout Split",
  days: [
    {
      day: "Monday",
      focus: "Chest & Triceps",
      exercises: ["Bench Press", "Incline Dumbbell Press", "Chest Flyes", "Tricep Dips", "Overhead Tricep Extension"]
    },
    {
      day: "Tuesday",
      focus: "Back & Biceps",
      exercises: ["Deadlifts", "Pull-ups", "Bent-over Rows", "Bicep Curls", "Hammer Curls"]
    },
    {
      day: "Wednesday",
      focus: "Rest or Light Cardio",
      exercises: ["30-45 min brisk walking", "Light stretching", "Yoga"]
    },
    {
      day: "Thursday",
      focus: "Legs",
      exercises: ["Squats", "Leg Press", "Lunges", "Calf Raises", "Leg Curls"]
    },
    {
      day: "Friday",
      focus: "Shoulders & Abs",
      exercises: ["Shoulder Press", "Lateral Raises", "Front Raises", "Planks", "Crunches"]
    },
    {
      day: "Saturday",
      focus: "Full Body Circuit",
      exercises: ["Burpees", "Mountain Climbers", "Push-ups", "Squats", "Pull-ups"]
    },
    {
      day: "Sunday",
      focus: "Rest & Recovery",
      exercises: ["Active recovery", "Light walking", "Stretching"]
    }
  ]
}

const trainerProfile = {
  name: "James Mondal",
  role: "Head Coach",
  qualifications: [
    "Diploma in Personal Training",
    "REPS India Registered Exercise Professional",
    "Skill India Certified Trainer",
    "PD:Approval Accredited"
  ],
  achievements: [
    "15+ years of professional training experience",
    "Former professional athlete",
    "Helped 1000+ clients transform their fitness",
    "Specialist in strength, conditioning, and body transformation"
  ],
  certificates: [
    "Diploma in Personal Training",
    "Certificate of Achievement",
    "Certificate of Registration"
  ]
}

export default function WorkflowPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user')
    if (user) {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // First check if user exists in database
      const userResponse = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: formData.email, password: "dummy" }), // We don't care about password here
      })

      if (!userResponse.ok) {
        setError("User not found. Please register first.")
        setLoading(false)
        return
      }

      // Check workflow password
      if (formData.password !== WORKFLOW_PASSWORD) {
        setError("Invalid workflow password.")
        setLoading(false)
        return
      }

      setIsAuthenticated(true)
      localStorage.setItem('workflow_authenticated', 'true')
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="mb-8 flex items-center justify-center gap-3">
            <Image
              src="/images/logo.png"
              alt="James Fitness Logo"
              width={56}
              height={56}
              className="object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-[var(--font-oswald)] text-xl font-bold uppercase tracking-wider text-foreground">
                James
              </span>
              <span className="font-[var(--font-oswald)] text-sm font-medium uppercase tracking-widest text-primary">
                Fitness
              </span>
            </div>
          </Link>

          {/* Card */}
          <div className="rounded-lg bg-card p-6 shadow-xl md:p-8">
            <div className="mb-6 text-center">
              <h1 className="mb-2 font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-wide text-foreground">
                Workflow Access
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter your registered email and the gym owner password
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Registered Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Workflow Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Enter gym owner password"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
                disabled={loading}
              >
                {loading ? 'Authenticating...' : 'Access Workflow'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="James Fitness Logo"
                width={48}
                height={48}
                className="object-contain"
              />
              <div>
                <h1 className="font-[var(--font-oswald)] text-xl font-bold uppercase tracking-wide text-foreground">
                  James Fitness
                </h1>
                <p className="text-sm text-muted-foreground">Workout Dashboard</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => router.push('/')}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Diet Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="font-[var(--font-oswald)] text-xl uppercase tracking-wide">
                {dietPlan.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dietPlan.meals.map((meal, index) => (
                  <div key={index} className="rounded-lg border p-4">
                    <h3 className="font-semibold text-foreground">{meal.time}</h3>
                    <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
                      {meal.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs font-medium text-primary">{meal.calories}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Workout Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="font-[var(--font-oswald)] text-xl uppercase tracking-wide">
                {workoutPlan.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workoutPlan.days.map((day, index) => (
                  <div key={index} className="rounded-lg border p-4">
                    <h3 className="font-semibold text-foreground">{day.day}</h3>
                    <p className="text-sm text-primary font-medium">{day.focus}</p>
                    <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
                      {day.exercises.map((exercise, i) => (
                        <li key={i}>{exercise}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trainer Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="font-[var(--font-oswald)] text-xl uppercase tracking-wide">
                {trainerProfile.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{trainerProfile.role}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                    Qualifications
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    {trainerProfile.qualifications.map((qualification) => (
                      <li key={qualification}>{qualification}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                    Achievements
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    {trainerProfile.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                    Key Certificates
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    {trainerProfile.certificates.map((certificate) => (
                      <li key={certificate}>{certificate}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}