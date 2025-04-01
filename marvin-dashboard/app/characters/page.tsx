'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard-sidebar";
import DashboardHeader from "@/components/dashboard-header";

interface CharacterFile {
  id: string;
  agent_name: string;
  display_name: string;
  content: any;
  version: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function CharactersPage() {
  const [characters, setCharacters] = useState<CharacterFile[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClientComponentClient();

  useEffect(() => {
    async function fetchCharacters() {
      try {
        console.log('Fetching characters from API...');
        const response = await fetch('/api/get-characters');
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch characters');
        }
        
        const data = await response.json();
        console.log(`Fetched ${data.length} characters from API`);
        setCharacters(data);
      } catch (error) {
        console.error('Error fetching characters:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  const content = (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-400">Character Files</h1>
        <Link href="/characters/new">
          <Button className="bg-green-600 hover:bg-green-700">
            Create New Character
          </Button>
        </Link>
      </div>

      {loading ? (
        <p className="text-purple-300">Loading characters...</p>
      ) : characters.length === 0 ? (
        <Card className="border-purple-500/30 bg-purple-900/20 text-white">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center space-y-4 py-8">
              <p className="text-purple-300">No character files found</p>
              <Link href="/characters/new">
                <Button className="bg-green-600 hover:bg-green-700">
                  Create Your First Character
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <Card key={character.id} className="border-purple-500/30 bg-purple-900/20 text-white">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-green-400">{character.display_name}</CardTitle>
                  <Badge
                    variant="outline"
                    className={character.is_active ? "border-green-500 bg-green-500/20 text-green-300" : "border-red-500 bg-red-500/20 text-red-300"}
                  >
                    {character.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <CardDescription className="text-purple-300">
                  Agent: {character.agent_name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-purple-300">Version:</span>
                    <span className="text-sm">{character.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-purple-300">Created:</span>
                    <span className="text-sm">{formatDate(character.created_at)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-purple-300">Updated:</span>
                    <span className="text-sm">{formatDate(character.updated_at)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Link href={`/characters/${character.id}`}>
                  <Button variant="outline" className="border-purple-500/30 text-purple-300">
                    View Details
                  </Button>
                </Link>
                <Link href={`/characters/${character.id}/edit`}>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Edit
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <DashboardSidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-auto">
            {content}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
