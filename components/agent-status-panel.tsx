import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

const agents = [
  {
    id: 1,
    name: "Yona",
    role: "Music Composer",
    status: "active",
    avatar: "/placeholder.svg?height=40&width=40",
    task: "Creating new melody for upcoming track",
    progress: 65,
  },
  {
    id: 2,
    name: "Angus",
    role: "Sound Engineer",
    status: "idle",
    avatar: "/placeholder.svg?height=40&width=40",
    task: "Waiting for new composition",
    progress: 0,
  },
  {
    id: 3,
    name: "Mr Kim",
    role: "Social Media Manager",
    status: "active",
    avatar: "/placeholder.svg?height=40&width=40",
    task: "Scheduling YouTube premiere",
    progress: 80,
  },
  {
    id: 4,
    name: "Nanny Noo",
    role: "Visual Artist",
    status: "busy",
    avatar: "/placeholder.svg?height=40&width=40",
    task: "Creating album artwork",
    progress: 45,
  },
]

export default function AgentStatusPanel() {
  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold text-green-400">Agent Status</CardTitle>
        <CardDescription className="text-purple-300">Current status and tasks of all agents</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex items-center justify-between rounded-lg border border-purple-500/30 bg-purple-950/50 p-3"
            >
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={agent.avatar} alt={agent.name} />
                  <AvatarFallback className="bg-purple-700">{agent.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{agent.name}</h3>
                    <Badge
                      variant="outline"
                      className={`
                        ${agent.status === "active" ? "border-green-500 bg-green-500/20 text-green-300" : ""}
                        ${agent.status === "idle" ? "border-yellow-500 bg-yellow-500/20 text-yellow-300" : ""}
                        ${agent.status === "busy" ? "border-orange-500 bg-orange-500/20 text-orange-300" : ""}
                      `}
                    >
                      {agent.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-purple-300">{agent.role}</p>
                </div>
              </div>
              <div className="w-1/2">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs">{agent.task}</span>
                  <span className="text-xs font-medium">{agent.progress}%</span>
                </div>
                <Progress
                  value={agent.progress}
                  className="h-2 bg-purple-800"
                  indicatorClassName={`
                    ${agent.status === "active" ? "bg-green-500" : ""}
                    ${agent.status === "idle" ? "bg-yellow-500" : ""}
                    ${agent.status === "busy" ? "bg-orange-500" : ""}
                  `}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

