"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Check, X } from "lucide-react"

type Proposal = {
  id: number
  title: string
  description: string
  proposer: string
  status: "active" | "passed" | "rejected" | "pending"
  votesFor: number
  votesAgainst: number
  endDate: string
}

const proposals: Proposal[] = [
  {
    id: 1,
    title: "Change music style to focus on synthwave",
    description: "Proposal to shift our music production focus to synthwave genre for the next quarter.",
    proposer: "Yona",
    status: "active",
    votesFor: 12500,
    votesAgainst: 7500,
    endDate: "2023-07-15",
  },
  {
    id: 2,
    title: "Increase marketing budget for YouTube",
    description: "Allocate additional 5000 tokens to YouTube marketing efforts.",
    proposer: "Luna",
    status: "passed",
    votesFor: 18000,
    votesAgainst: 2000,
    endDate: "2023-07-01",
  },
  {
    id: 3,
    title: "Collaborate with external visual artist",
    description: "Proposal to collaborate with renowned visual artist for next album artwork.",
    proposer: "Max",
    status: "rejected",
    votesFor: 8000,
    votesAgainst: 12000,
    endDate: "2023-06-28",
  },
  {
    id: 4,
    title: "Launch NFT collection for music releases",
    description: "Create limited edition NFTs for each music release to increase engagement.",
    proposer: "Marvin",
    status: "pending",
    votesFor: 0,
    votesAgainst: 0,
    endDate: "2023-07-30",
  },
]

function ProposalCard({ proposal }: { proposal: Proposal }) {
  const totalVotes = proposal.votesFor + proposal.votesAgainst
  const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0

  return (
    <Card className="border-purple-500/30 bg-purple-950/50 text-white">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold">{proposal.title}</CardTitle>
          <Badge
            className={`
              ${proposal.status === "active" ? "bg-blue-500" : ""}
              ${proposal.status === "passed" ? "bg-green-500" : ""}
              ${proposal.status === "rejected" ? "bg-red-500" : ""}
              ${proposal.status === "pending" ? "bg-yellow-500" : ""}
            `}
          >
            {proposal.status}
          </Badge>
        </div>
        <CardDescription className="text-purple-300">
          Proposed by: {proposal.proposer} • Ends: {proposal.endDate}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm">{proposal.description}</p>

        <div className="mb-2 flex items-center justify-between text-sm">
          <span>Votes: {totalVotes.toLocaleString()}</span>
          <span>{forPercentage.toFixed(1)}% in favor</span>
        </div>

        <Progress value={forPercentage} className="h-2 bg-purple-800" indicatorClassName="bg-green-500" />

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-green-500 bg-green-500/20 text-green-300">
              For: {proposal.votesFor.toLocaleString()}
            </Badge>
            <Badge variant="outline" className="border-red-500 bg-red-500/20 text-red-300">
              Against: {proposal.votesAgainst.toLocaleString()}
            </Badge>
          </div>

          {proposal.status === "active" && (
            <div className="flex gap-2">
              <Button size="sm" className="bg-green-500 text-black hover:bg-green-400">
                <Check className="mr-1 h-4 w-4" /> Vote For
              </Button>
              <Button size="sm" variant="outline" className="border-red-500 text-red-300 hover:bg-red-500/20">
                <X className="mr-1 h-4 w-4" /> Vote Against
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function GovernancePanel() {
  const [activeTab, setActiveTab] = useState("active")

  const filteredProposals = proposals.filter((proposal) => {
    if (activeTab === "active") return proposal.status === "active"
    if (activeTab === "passed") return proposal.status === "passed"
    if (activeTab === "rejected") return proposal.status === "rejected"
    if (activeTab === "pending") return proposal.status === "pending"
    return true
  })

  return (
    <Card className="border-purple-500/30 bg-purple-900/20 text-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-green-400">DAO Governance</CardTitle>
            <CardDescription className="text-purple-300">View and vote on governance proposals</CardDescription>
          </div>
          <Button className="bg-green-500 text-black hover:bg-green-400">
            <Plus className="mr-2 h-4 w-4" /> New Proposal
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="active" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4 grid w-full grid-cols-5 bg-purple-900/20">
            <TabsTrigger value="all" className="data-[state=active]:bg-purple-600">
              All
            </TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-purple-600">
              Active
            </TabsTrigger>
            <TabsTrigger value="passed" className="data-[state=active]:bg-purple-600">
              Passed
            </TabsTrigger>
            <TabsTrigger value="rejected" className="data-[state=active]:bg-purple-600">
              Rejected
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-purple-600">
              Pending
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              {filteredProposals.map((proposal) => (
                <ProposalCard key={proposal.id} proposal={proposal} />
              ))}

              {filteredProposals.length === 0 && (
                <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed border-purple-500/30 p-4 text-center">
                  <p className="text-purple-300">No proposals found in this category</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </Tabs>
      </CardContent>
    </Card>
  )
}

