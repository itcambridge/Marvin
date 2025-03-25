"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Chart,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendItem,
} from "@/components/ui/chart"
import { Area, AreaChart, Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const engagementData = [
  { date: "Jan", views: 4000, likes: 2400, comments: 1200 },
  { date: "Feb", views: 3000, likes: 1800, comments: 900 },
  { date: "Mar", views: 5000, likes: 3200, comments: 1600 },
  { date: "Apr", views: 7000, likes: 4500, comments: 2200 },
  { date: "May", views: 6000, likes: 3800, comments: 1900 },
  { date: "Jun", views: 8000, likes: 5200, comments: 2600 },
  { date: "Jul", views: 9000, likes: 6000, comments: 3000 },
]

const platformData = [
  { platform: "YouTube", followers: 12000, engagement: 8500 },
  { platform: "Twitter", followers: 8000, engagement: 5500 },
  { platform: "Instagram", followers: 15000, engagement: 10000 },
  { platform: "TikTok", followers: 20000, engagement: 14000 },
  { platform: "Spotify", followers: 5000, engagement: 3500 },
]

const auditLogData = [
  { date: "2023-06-01", agent: "Yona", actions: 24, outcomes: 18 },
  { date: "2023-06-02", agent: "Angus", actions: 18, outcomes: 15 },
  { date: "2023-06-03", agent: "Luna", actions: 30, outcomes: 25 },
  { date: "2023-06-04", agent: "Max", actions: 22, outcomes: 20 },
  { date: "2023-06-05", agent: "Marvin", actions: 28, outcomes: 24 },
]

export default function MetricsPanel() {
  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold text-green-400">Metrics & Analytics</CardTitle>
        <CardDescription className="text-purple-300">Performance metrics and engagement analytics</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="engagement" className="w-full">
          <TabsList className="mb-4 grid w-full grid-cols-3 bg-purple-900/20">
            <TabsTrigger value="engagement" className="data-[state=active]:bg-purple-600">
              Engagement
            </TabsTrigger>
            <TabsTrigger value="platforms" className="data-[state=active]:bg-purple-600">
              Platforms
            </TabsTrigger>
            <TabsTrigger value="audit" className="data-[state=active]:bg-purple-600">
              Audit Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="engagement">
            <div className="h-[300px] w-full">
              <Chart>
                <ChartContainer>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={engagementData}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorComments" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#EC4899" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#EC4899" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" stroke="#A78BFA" />
                      <YAxis stroke="#A78BFA" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="views" stroke="#10B981" fillOpacity={1} fill="url(#colorViews)" />
                      <Area type="monotone" dataKey="likes" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorLikes)" />
                      <Area
                        type="monotone"
                        dataKey="comments"
                        stroke="#EC4899"
                        fillOpacity={1}
                        fill="url(#colorComments)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <ChartLegend className="mt-4 justify-center">
                  <ChartLegendItem name="Views" color="#10B981" />
                  <ChartLegendItem name="Likes" color="#8B5CF6" />
                  <ChartLegendItem name="Comments" color="#EC4899" />
                </ChartLegend>
              </Chart>
            </div>
          </TabsContent>

          <TabsContent value="platforms">
            <div className="h-[300px] w-full">
              <Chart>
                <ChartContainer>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={platformData}>
                      <XAxis dataKey="platform" stroke="#A78BFA" />
                      <YAxis stroke="#A78BFA" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="followers" fill="#10B981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="engagement" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <ChartLegend className="mt-4 justify-center">
                  <ChartLegendItem name="Followers" color="#10B981" />
                  <ChartLegendItem name="Engagement" color="#8B5CF6" />
                </ChartLegend>
              </Chart>
            </div>
          </TabsContent>

          <TabsContent value="audit">
            <div className="h-[300px] w-full">
              <Chart>
                <ChartContainer>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={auditLogData}>
                      <XAxis dataKey="date" stroke="#A78BFA" />
                      <YAxis stroke="#A78BFA" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="actions" stroke="#10B981" strokeWidth={2} />
                      <Line type="monotone" dataKey="outcomes" stroke="#EC4899" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <ChartLegend className="mt-4 justify-center">
                  <ChartLegendItem name="Actions" color="#10B981" />
                  <ChartLegendItem name="Outcomes" color="#EC4899" />
                </ChartLegend>
              </Chart>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

