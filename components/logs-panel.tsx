"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Download, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"

type LogEntry = {
  id: number
  timestamp: string
  agent: string
  taskType: string
  status: "completed" | "failed" | "in_progress"
  description: string
  details?: string
}

const logEntries: LogEntry[] = [
  {
    id: 1,
    timestamp: "2023-07-10 14:32:45",
    agent: "Yona",
    taskType: "composition",
    status: "completed",
    description: "Created new melody for 'Neon Dreams' track",
    details: "Used chord progression Am-F-C-G with 120 BPM tempo",
  },
  {
    id: 2,
    timestamp: "2023-07-10 12:15:22",
    agent: "Angus",
    taskType: "audio_processing",
    status: "completed",
    description: "Mixed and mastered 'Synthwave Nights' track",
    details: "Applied compression, EQ, and reverb to enhance spatial qualities",
  },
  {
    id: 3,
    timestamp: "2023-07-10 10:05:17",
    agent: "Mr Kim",
    taskType: "social_media",
    status: "completed",
    description: "Posted new track teaser on Twitter",
    details: "Received 245 likes and 78 retweets in first hour",
  },
  {
    id: 4,
    timestamp: "2023-07-09 18:45:33",
    agent: "Nanny Noo",
    taskType: "visual",
    status: "failed",
    description: "Generate album artwork for 'Synthwave Collection'",
    details: "Failed due to style inconsistency, retrying with adjusted parameters",
  },
  {
    id: 5,
    timestamp: "2023-07-09 16:22:10",
    agent: "Yona",
    taskType: "composition",
    status: "completed",
    description: "Created bassline for 'Digital Dawn' track",
    details: "Used analog synth emulation with 16th note pattern",
  },
  {
    id: 6,
    timestamp: "2023-07-09 14:10:05",
    agent: "Marvin",
    taskType: "orchestration",
    status: "completed",
    description: "Scheduled tasks for weekly release cycle",
    details: "Assigned 12 tasks across 4 agents with priority weighting",
  },
  {
    id: 7,
    timestamp: "2023-07-09 11:05:42",
    agent: "Mr Kim",
    taskType: "social_media",
    status: "in_progress",
    description: "Creating YouTube premiere for 'Neon Dreams'",
    details: "Setting up premiere for July 15th with promotional graphics",
  },
  {
    id: 8,
    timestamp: "2023-07-08 22:15:30",
    agent: "Angus",
    taskType: "audio_processing",
    status: "completed",
    description: "Created stem files for 'Digital Dawn'",
    details: "Separated into drums, bass, melody, and atmosphere stems",
  },
  {
    id: 9,
    timestamp: "2023-07-08 20:05:18",
    agent: "Nanny Noo",
    taskType: "visual",
    status: "completed",
    description: "Created visualizer for 'Synthwave Nights'",
    details: "Used audio reactivity to drive neon cityscape animation",
  },
  {
    id: 10,
    timestamp: "2023-07-08 16:45:22",
    agent: "Yona",
    taskType: "composition",
    status: "completed",
    description: "Finalized arrangement for 'Neon Dreams'",
    details: "Added bridge section and extended outro for DJ-friendly mixing",
  },
]

export default function LogsPanel() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const filteredLogs = logEntries.filter((log) => {
    // Filter by search query
    const matchesSearch =
      log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.agent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.taskType.toLowerCase().includes(searchQuery.toLowerCase())

    // Filter by agent
    const matchesAgent = selectedAgent === "all" || log.agent === selectedAgent

    // Filter by status
    const matchesStatus = selectedStatus === "all" || log.status === selectedStatus

    return matchesSearch && matchesAgent && matchesStatus
  })

  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-green-400">Task History Logs</CardTitle>
            <CardDescription className="text-purple-300">
              Comprehensive history of all agent tasks and activities
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-purple-500/30 bg-purple-950/50 text-purple-300 hover:bg-purple-800 hover:text-white"
            >
              <Calendar className="mr-2 h-4 w-4" /> Date Range
            </Button>
            <Button className="bg-green-500 text-black hover:bg-green-400">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search logs..."
              className="w-full bg-purple-900/20 pl-8 text-white placeholder:text-purple-300 focus-visible:ring-purple-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={selectedAgent} onValueChange={setSelectedAgent}>
              <SelectTrigger className="w-[140px] border-purple-500/30 bg-purple-950/50 text-white">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Agent" />
              </SelectTrigger>
              <SelectContent className="border-purple-500/30 bg-purple-950 text-white">
                <SelectItem value="all">All Agents</SelectItem>
                <SelectItem value="Yona">Yona</SelectItem>
                <SelectItem value="Angus">Angus</SelectItem>
                <SelectItem value="Mr Kim">Mr Kim</SelectItem>
                <SelectItem value="Nanny Noo">Nanny Noo</SelectItem>
                <SelectItem value="Marvin">Marvin</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[140px] border-purple-500/30 bg-purple-950/50 text-white">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="border-purple-500/30 bg-purple-950 text-white">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div key={log.id} className="rounded-lg border border-purple-500/30 bg-purple-950/50 p-3">
                <div className="mb-2 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={`
                        ${log.taskType === "composition" ? "bg-blue-500" : ""}
                        ${log.taskType === "audio_processing" ? "bg-purple-500" : ""}
                        ${log.taskType === "social_media" ? "bg-pink-500" : ""}
                        ${log.taskType === "visual" ? "bg-orange-500" : ""}
                        ${log.taskType === "orchestration" ? "bg-green-500" : ""}
                      `}
                    >
                      {log.taskType.replace("_", " ")}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`
                        ${log.status === "completed" ? "border-green-500 bg-green-500/20 text-green-300" : ""}
                        ${log.status === "failed" ? "border-red-500 bg-red-500/20 text-red-300" : ""}
                        ${log.status === "in_progress" ? "border-yellow-500 bg-yellow-500/20 text-yellow-300" : ""}
                      `}
                    >
                      {log.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <span className="text-xs text-purple-300">{log.timestamp}</span>
                </div>
                <div className="mb-1">
                  <span className="font-medium text-green-400">{log.agent}:</span> {log.description}
                </div>
                {log.details && <div className="text-sm text-purple-300">{log.details}</div>}
              </div>
            ))}

            {filteredLogs.length === 0 && (
              <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed border-purple-500/30 p-4 text-center">
                <p className="text-purple-300">No log entries match your filters</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

