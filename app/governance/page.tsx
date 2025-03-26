"use client"

import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Plus, Check, X, MinusCircle, Calendar } from "lucide-react"
import { format, addDays } from "date-fns"

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface NewProposal {
  title: string
  description: string
  category: string
}

interface Proposal {
  id: string
  title: string
  description: string
  proposer: string
  status: string
  votes_for: number
  votes_against: number
  votes_abstain: number
  total_votes: number
  start_date: string
  end_date: string
  category: string
  created_at: string
}

function ProposalCard({ proposal }: { proposal: Proposal }) {
  const totalVotes = proposal.total_votes || 0
  const forPercentage = totalVotes > 0 ? (proposal.votes_for / totalVotes) * 100 : 0
  const againstPercentage = totalVotes > 0 ? (proposal.votes_against / totalVotes) * 100 : 0
  const abstainPercentage = totalVotes > 0 ? (proposal.votes_abstain / totalVotes) * 100 : 0

  const isActive = new Date(proposal.end_date) > new Date()

  return (
    <Card className="border-purple-500/30 bg-purple-950/50 text-white">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold">{proposal.title}</CardTitle>
            <Badge variant="outline" className="mt-1">
              {proposal.category}
            </Badge>
          </div>
          <Badge
            className={`
              ${isActive && proposal.status === "active" ? "bg-blue-500" : ""}
              ${proposal.status === "passed" ? "bg-green-500" : ""}
              ${proposal.status === "rejected" ? "bg-red-500" : ""}
              ${proposal.status === "pending" ? "bg-yellow-500" : ""}
            `}
          >
            {proposal.status}
          </Badge>
        </div>
        <CardDescription className="text-purple-300">
          Proposed by: {proposal.proposer} • Start: {format(new Date(proposal.start_date), "MMM d, yyyy")} • 
          End: {format(new Date(proposal.end_date), "MMM d, yyyy")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm">{proposal.description}</p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>For ({forPercentage.toFixed(1)}%)</span>
            <span>{proposal.votes_for.toLocaleString()} votes</span>
          </div>
          <Progress value={forPercentage} className="h-2 bg-purple-800" indicatorClassName="bg-green-500" />

          <div className="flex items-center justify-between text-sm">
            <span>Against ({againstPercentage.toFixed(1)}%)</span>
            <span>{proposal.votes_against.toLocaleString()} votes</span>
          </div>
          <Progress value={againstPercentage} className="h-2 bg-purple-800" indicatorClassName="bg-red-500" />

          <div className="flex items-center justify-between text-sm">
            <span>Abstain ({abstainPercentage.toFixed(1)}%)</span>
            <span>{proposal.votes_abstain.toLocaleString()} votes</span>
          </div>
          <Progress value={abstainPercentage} className="h-2 bg-purple-800" indicatorClassName="bg-yellow-500" />
        </div>

        {isActive && proposal.status === "active" && (
          <div className="mt-4 flex gap-2">
            <Button size="sm" className="flex-1 bg-green-500 text-black hover:bg-green-400">
              <Check className="mr-1 h-4 w-4" /> Vote For
            </Button>
            <Button size="sm" variant="outline" className="flex-1 border-red-500 text-red-300 hover:bg-red-500/20">
              <X className="mr-1 h-4 w-4" /> Vote Against
            </Button>
            <Button size="sm" variant="outline" className="flex-1 border-yellow-500 text-yellow-300 hover:bg-yellow-500/20">
              <MinusCircle className="mr-1 h-4 w-4" /> Abstain
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function GovernancePage() {
  const [proposals, setProposals] = useState<Proposal[]>([])
  const [activeTab, setActiveTab] = useState("active")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loading, setLoading] = useState(true)
  const [newProposal, setNewProposal] = useState<NewProposal>({
    title: "",
    description: "",
    category: ""
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    fetchProposals()
  }, [])

  async function fetchProposals() {
    try {
      const { data, error } = await supabase
        .from("proposals")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      setProposals(data || [])
    } catch (error) {
      console.error("Error fetching proposals:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleNewProposal(e: React.FormEvent) {
    e.preventDefault()
    try {
      const startDate = new Date()
      const endDate = addDays(startDate, 7) // 7-day voting period

      const { data, error } = await supabase
        .from("proposals")
        .insert([
          {
            title: newProposal.title,
            description: newProposal.description,
            category: newProposal.category,
            proposer: "Anonymous", // Replace with actual user when auth is implemented
            status: "active",
            votes_for: 0,
            votes_against: 0,
            votes_abstain: 0,
            total_votes: 0,
            start_date: format(startDate, "yyyy-MM-dd"),
            end_date: format(endDate, "yyyy-MM-dd")
          }
        ])
        .select()

      if (error) {
        console.error("Supabase error:", error)
        throw error
      }

      // Reset form and close dialog
      setNewProposal({ title: "", description: "", category: "" })
      setIsDialogOpen(false)
      
      // Refresh proposals list
      fetchProposals()
    } catch (error) {
      console.error("Error creating proposal:", error)
    }
  }

  const categories = Array.from(new Set(proposals.map(p => p.category)))

  const filteredProposals = proposals.filter((proposal) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "active" && new Date(proposal.end_date) > new Date() && proposal.status === "active") ||
      (activeTab === "passed" && proposal.status === "passed") ||
      (activeTab === "rejected" && proposal.status === "rejected") ||
      (activeTab === "pending" && proposal.status === "pending")

    const matchesCategory = selectedCategory === "all" || proposal.category === selectedCategory

    return matchesTab && matchesCategory
  })

  return (
    <div className="container mx-auto p-6">
      <Card className="border-purple-500/30 bg-purple-900/20 text-white">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-green-400">DAO Governance</CardTitle>
              <CardDescription className="text-purple-300">View and vote on governance proposals</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-green-500 text-black hover:bg-green-400">
                  <Plus className="mr-2 h-4 w-4" /> New Proposal
                </Button>
              </DialogTrigger>
              <DialogContent className="border-purple-500/30 bg-purple-950 text-white sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create New Proposal</DialogTitle>
                  <DialogDescription className="text-purple-300">
                    Submit a new proposal for the DAO to vote on. The voting period will last for 7 days.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleNewProposal} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newProposal.title}
                      onChange={(e) => setNewProposal({ ...newProposal, title: e.target.value })}
                      placeholder="Enter proposal title"
                      className="border-purple-500/30 bg-purple-900/50"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newProposal.category}
                      onChange={(e) => setNewProposal({ ...newProposal, category: e.target.value })}
                      placeholder="e.g., Finance, Governance, Technical"
                      className="border-purple-500/30 bg-purple-900/50"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProposal.description}
                      onChange={(e) => setNewProposal({ ...newProposal, description: e.target.value })}
                      placeholder="Enter proposal description"
                      className="min-h-[100px] border-purple-500/30 bg-purple-900/50"
                      required
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                      className="border-purple-500/30 text-purple-300 hover:bg-purple-900/50"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-green-500 text-black hover:bg-green-400">
                      Submit Proposal
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-4">
            <Tabs defaultValue="active" value={activeTab} onValueChange={setActiveTab} className="flex-1">
              <TabsList className="grid w-full grid-cols-5 bg-purple-900/20">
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
            </Tabs>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px] border-purple-500/30 bg-purple-950/50">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ScrollArea className="h-[600px]">
            <div className="space-y-4">
              {filteredProposals.map((proposal) => (
                <ProposalCard key={proposal.id} proposal={proposal} />
              ))}
              {filteredProposals.length === 0 && (
                <div className="text-center text-purple-300">
                  {loading ? "Loading proposals..." : "No proposals found"}
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
} 