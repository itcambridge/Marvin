import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const activities = [
  {
    id: 1,
    type: "task_completed",
    agent: "Yona",
    description: "Completed new melody composition",
    time: "10 minutes ago",
  },
  {
    id: 2,
    type: "content_posted",
    agent: "Mr Kim",
    description: "Posted new track on YouTube",
    time: "1 hour ago",
  },
  {
    id: 3,
    type: "proposal_created",
    agent: "Marvin",
    description: "New governance proposal: Change music style",
    time: "2 hours ago",
  },
  {
    id: 4,
    type: "task_started",
    agent: "Nanny Noo",
    description: "Started creating album artwork",
    time: "3 hours ago",
  },
  {
    id: 5,
    type: "vote_completed",
    agent: "DAO",
    description: "Proposal 'Increase marketing budget' approved",
    time: "5 hours ago",
  },
  {
    id: 6,
    type: "task_completed",
    agent: "Angus",
    description: "Completed audio mastering for 'Neon Dreams'",
    time: "6 hours ago",
  },
  {
    id: 7,
    type: "content_posted",
    agent: "Mr Kim",
    description: "Posted teaser on Twitter",
    time: "8 hours ago",
  },
]

export default function ActivityFeed() {
  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold text-green-400">Activity Feed</CardTitle>
        <CardDescription className="text-purple-300">Recent activities and updates</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[350px] pr-4">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 rounded-lg border border-purple-500/30 bg-purple-950/50 p-3"
              >
                <Badge
                  className={`
                    mt-0.5 shrink-0
                    ${activity.type === "task_completed" ? "bg-green-500" : ""}
                    ${activity.type === "content_posted" ? "bg-blue-500" : ""}
                    ${activity.type === "proposal_created" ? "bg-purple-500" : ""}
                    ${activity.type === "task_started" ? "bg-orange-500" : ""}
                    ${activity.type === "vote_completed" ? "bg-pink-500" : ""}
                  `}
                >
                  {activity.type
                    .split("_")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </Badge>
                <div>
                  <p className="text-sm">
                    <span className="font-medium">{activity.agent}</span>: {activity.description}
                  </p>
                  <p className="text-xs text-purple-300">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

