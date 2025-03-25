"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { MoreHorizontal, GripVertical, Plus } from "lucide-react"

type Task = {
  id: number
  title: string
  agent: string
  priority: "high" | "medium" | "low"
  status: "pending" | "in_progress" | "completed"
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Compose new melody for upcoming track",
    agent: "Yona",
    priority: "high",
    status: "in_progress",
  },
  {
    id: 2,
    title: "Mix and master 'Neon Dreams' track",
    agent: "Angus",
    priority: "medium",
    status: "pending",
  },
  {
    id: 3,
    title: "Create promotional video for YouTube",
    agent: "Luna",
    priority: "high",
    status: "pending",
  },
  {
    id: 4,
    title: "Design album artwork for 'Synthwave Collection'",
    agent: "Max",
    priority: "medium",
    status: "in_progress",
  },
  {
    id: 5,
    title: "Schedule social media posts for new release",
    agent: "Luna",
    priority: "low",
    status: "pending",
  },
  {
    id: 6,
    title: "Analyze engagement metrics from last release",
    agent: "Marvin",
    priority: "low",
    status: "completed",
  },
]

function SortableTask({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between rounded-lg border border-purple-500/30 bg-purple-950/50 p-3"
    >
      <div className="flex items-center gap-3">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-purple-400 hover:text-purple-300 active:cursor-grabbing"
        >
          <GripVertical className="h-5 w-5" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-white">{task.title}</h3>
            <Badge
              variant="outline"
              className={`
                ${task.priority === "high" ? "border-red-500 bg-red-500/20 text-red-300" : ""}
                ${task.priority === "medium" ? "border-yellow-500 bg-yellow-500/20 text-yellow-300" : ""}
                ${task.priority === "low" ? "border-blue-500 bg-blue-500/20 text-blue-300" : ""}
              `}
            >
              {task.priority}
            </Badge>
            <Badge
              className={`
                ${task.status === "pending" ? "bg-purple-600" : ""}
                ${task.status === "in_progress" ? "bg-orange-500" : ""}
                ${task.status === "completed" ? "bg-green-500" : ""}
              `}
            >
              {task.status.split("_").join(" ")}
            </Badge>
          </div>
          <p className="text-xs text-purple-300">Assigned to: {task.agent}</p>
        </div>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-purple-300 hover:bg-purple-800 hover:text-purple-100">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="border-purple-500/30 bg-purple-950 text-white">
          <DropdownMenuItem className="hover:bg-purple-800">Edit Task</DropdownMenuItem>
          <DropdownMenuItem className="hover:bg-purple-800">Change Priority</DropdownMenuItem>
          <DropdownMenuItem className="hover:bg-purple-800">Reassign</DropdownMenuItem>
          <DropdownMenuItem className="hover:bg-purple-800">Mark as Completed</DropdownMenuItem>
          <DropdownMenuItem className="hover:bg-purple-800">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default function TaskQueuePanel() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id)
        const newIndex = items.findIndex((item) => item.id === over.id)

        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-green-400">Task Queue</CardTitle>
            <CardDescription className="text-purple-300">Drag and drop to reorder tasks</CardDescription>
          </div>
          <Button className="bg-green-500 text-black hover:bg-green-400">
            <Plus className="mr-2 h-4 w-4" /> Add Task
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {tasks.map((task) => (
                <SortableTask key={task.id} task={task} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  )
}

