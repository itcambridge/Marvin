'use client';

import { useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard-sidebar";
import DashboardHeader from "@/components/dashboard-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from 'next/navigation';

// Define the character structure
interface CharacterData {
  name: string;
  bio: string[];
  lore: string[];
  adjectives: string[];
  topics: string[];
  style: {
    all: string[];
    chat: string[];
    post: string[];
  };
  messageExamples: any[];
  postExamples: string[];
  settings: {
    secrets: Record<string, string>;
    voice: {
      model: string;
    };
    model: string;
  };
  plugins: any[];
}

export default function NewCharacterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [characterData, setCharacterData] = useState<CharacterData>({
    name: '',
    bio: [],
    lore: [],
    adjectives: [],
    topics: [],
    style: {
      all: [],
      chat: [],
      post: []
    },
    messageExamples: [],
    postExamples: [],
    settings: {
      secrets: {},
      voice: {
        model: 'en_US-female-medium'
      },
      model: 'gpt-4'
    },
    plugins: []
  });
  
  // Form state for each step
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    role: '',
    description: ''
  });
  
  const [background, setBackground] = useState({
    background: '',
    personality: '',
    interests: ''
  });
  
  const [communication, setCommunication] = useState({
    communicationStyle: '',
    exampleScenarios: ''
  });
  
  const [refinement, setRefinement] = useState({
    refinementPrompt: ''
  });
  
  const supabase = createClientComponentClient();
  
  // Navigation between steps
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  
  // Handle basic info submission
  async function handleBasicInfoSubmit() {
    setIsGenerating(true);
    
    try {
      // Call API route to generate initial character data
      const response = await fetch('/api/generate-character', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'generateBasic',
          name: basicInfo.name,
          role: basicInfo.role,
          description: basicInfo.description
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate character');
      }
      
      const data = await response.json();
      
      // Update character data with the generated content
      setCharacterData({
        ...characterData,
        name: basicInfo.name,
        ...data
      });
      
      nextStep();
    } catch (error) {
      console.error('Error generating character:', error);
      alert('Failed to generate character. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }
  
  // Handle background info submission
  async function handleBackgroundSubmit() {
    setIsGenerating(true);
    
    try {
      // Call API route to enhance character with background
      const response = await fetch('/api/generate-character', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'enhanceBackground',
          character: characterData,
          background: background.background,
          personality: background.personality,
          interests: background.interests
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to enhance character');
      }
      
      const data = await response.json();
      
      // Update character data with the enhanced content
      setCharacterData({
        ...characterData,
        ...data
      });
      
      nextStep();
    } catch (error) {
      console.error('Error enhancing character:', error);
      alert('Failed to enhance character. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }
  
  // Handle communication style submission
  async function handleCommunicationSubmit() {
    setIsGenerating(true);
    
    try {
      // Call API route to add interaction examples
      const response = await fetch('/api/generate-character', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'addInteractions',
          character: characterData,
          communicationStyle: communication.communicationStyle,
          exampleScenarios: communication.exampleScenarios
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add interactions');
      }
      
      const data = await response.json();
      
      // Update character data with the interaction examples
      setCharacterData({
        ...characterData,
        ...data
      });
      
      nextStep();
    } catch (error) {
      console.error('Error adding interactions:', error);
      alert('Failed to add interactions. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }
  
  // Handle refinement submission
  async function handleRefinementSubmit() {
    if (refinement.refinementPrompt) {
      setIsGenerating(true);
      
      try {
        // Call API route to refine the character
        const response = await fetch('/api/generate-character', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            action: 'refineCharacter',
            character: characterData,
            refinementPrompt: refinement.refinementPrompt
          }),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to refine character');
        }
        
        const data = await response.json();
        
        // Update character data with the refined content
        setCharacterData({
          ...characterData,
          ...data
        });
      } catch (error) {
        console.error('Error refining character:', error);
        alert('Failed to refine character. Please try again.');
      } finally {
        setIsGenerating(false);
      }
    }
  }
  
  // Save the character to the database using server API route
  async function saveCharacter() {
    setIsGenerating(true);
    
    try {
      console.log('Starting character save process via API route...');
      
      // Check if character data is valid
      if (!characterData.name) {
        console.error('Character name is required');
        throw new Error('Character name is required');
      }
      
      // Log the data being sent to the API
      console.log('Sending character data to API:', {
        name: characterData.name,
        dataSize: JSON.stringify(characterData).length
      });
      
      // Call the server-side API route to save the character
      const response = await fetch('/api/save-character', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(characterData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save character');
      }
      
      const data = await response.json();
      console.log('Character saved successfully:', data);
      
      // Redirect to the character list page
      router.push('/characters');
    } catch (error) {
      // Enhanced error logging
      console.error('Error saving character:', error);
      
      if (error instanceof Error) {
        console.error('Error message:', error.message);
        alert(`Failed to save character: ${error.message}`);
      } else {
        alert('Failed to save character. Please try again.');
      }
    } finally {
      setIsGenerating(false);
    }
  }
  
  // Render the appropriate step
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card className="border-purple-500/30 bg-purple-900/20 text-white">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-green-400">Basic Information</CardTitle>
              <CardDescription className="text-purple-300">
                Let's start with the basics about your character
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Character Name</Label>
                <Input 
                  id="name" 
                  value={basicInfo.name} 
                  onChange={(e) => setBasicInfo({...basicInfo, name: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30"
                />
              </div>
              
              <div>
                <Label htmlFor="role">Role/Occupation</Label>
                <Input 
                  id="role" 
                  value={basicInfo.role} 
                  onChange={(e) => setBasicInfo({...basicInfo, role: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30"
                  placeholder="e.g., K-pop vocalist, Software Engineer, Chef"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Brief Description</Label>
                <Textarea 
                  id="description" 
                  value={basicInfo.description} 
                  onChange={(e) => setBasicInfo({...basicInfo, description: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-32"
                  placeholder="Describe your character in a few sentences. Include personality traits, background, and any unique characteristics."
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleBasicInfoSubmit} 
                disabled={!basicInfo.name || isGenerating}
                className="bg-green-600 hover:bg-green-700 ml-auto"
              >
                {isGenerating ? 'Generating...' : 'Next'}
              </Button>
            </CardFooter>
          </Card>
        );
      
      case 2:
        return (
          <Card className="border-purple-500/30 bg-purple-900/20 text-white">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-green-400">Background & Personality</CardTitle>
              <CardDescription className="text-purple-300">
                Tell us more about your character's background and personality
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="background">Background Story</Label>
                <Textarea 
                  id="background" 
                  value={background.background} 
                  onChange={(e) => setBackground({...background, background: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="Describe your character's background, history, and life experiences."
                />
              </div>
              
              <div>
                <Label htmlFor="personality">Personality Traits</Label>
                <Textarea 
                  id="personality" 
                  value={background.personality} 
                  onChange={(e) => setBackground({...background, personality: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="Describe your character's personality traits, quirks, and behaviors."
                />
              </div>
              
              <div>
                <Label htmlFor="interests">Interests & Expertise</Label>
                <Textarea 
                  id="interests" 
                  value={background.interests} 
                  onChange={(e) => setBackground({...background, interests: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="What topics is your character interested in or knowledgeable about?"
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                onClick={prevStep} 
                variant="outline" 
                className="border-purple-500/30 text-purple-300"
              >
                Back
              </Button>
              <Button 
                onClick={handleBackgroundSubmit} 
                disabled={isGenerating}
                className="bg-green-600 hover:bg-green-700"
              >
                {isGenerating ? 'Generating...' : 'Next'}
              </Button>
            </CardFooter>
          </Card>
        );
      
      case 3:
        return (
          <Card className="border-purple-500/30 bg-purple-900/20 text-white">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-green-400">Communication Style</CardTitle>
              <CardDescription className="text-purple-300">
                How does your character communicate and interact with others?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="communicationStyle">Communication Style</Label>
                <Textarea 
                  id="communicationStyle" 
                  value={communication.communicationStyle} 
                  onChange={(e) => setCommunication({...communication, communicationStyle: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="Describe how your character speaks, writes, and expresses themselves. Are they formal or casual? Do they use slang or technical language? Are they verbose or concise?"
                />
              </div>
              
              <div>
                <Label htmlFor="exampleScenarios">Example Scenarios</Label>
                <Textarea 
                  id="exampleScenarios" 
                  value={communication.exampleScenarios} 
                  onChange={(e) => setCommunication({...communication, exampleScenarios: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="Provide some example scenarios or topics your character might discuss, and how they would respond."
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                onClick={prevStep} 
                variant="outline" 
                className="border-purple-500/30 text-purple-300"
              >
                Back
              </Button>
              <Button 
                onClick={handleCommunicationSubmit} 
                disabled={isGenerating}
                className="bg-green-600 hover:bg-green-700"
              >
                {isGenerating ? 'Generating...' : 'Next'}
              </Button>
            </CardFooter>
          </Card>
        );
      
      case 4:
        return (
          <Card className="border-purple-500/30 bg-purple-900/20 text-white">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-green-400">Review & Refine</CardTitle>
              <CardDescription className="text-purple-300">
                Review your character and make any final adjustments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-purple-950/50 p-4 rounded-md overflow-auto max-h-96">
                <h3 className="text-lg font-medium mb-2">Character Preview</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Name</h4>
                    <p>{characterData.name}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Bio</h4>
                    <ul className="list-disc pl-5">
                      {characterData.bio.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Lore</h4>
                    <ul className="list-disc pl-5">
                      {characterData.lore.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Adjectives</h4>
                    <p>{characterData.adjectives.join(', ')}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Topics</h4>
                    <p>{characterData.topics.join(', ')}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-300">Style</h4>
                    <div className="pl-5">
                      <h5 className="text-xs font-medium text-purple-300">General</h5>
                      <ul className="list-disc pl-5">
                        {characterData.style.all.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      
                      <h5 className="text-xs font-medium text-purple-300 mt-2">Chat</h5>
                      <ul className="list-disc pl-5">
                        {characterData.style.chat.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      
                      <h5 className="text-xs font-medium text-purple-300 mt-2">Post</h5>
                      <ul className="list-disc pl-5">
                        {characterData.style.post.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <Label htmlFor="refinementPrompt">Refinement Instructions (Optional)</Label>
                <Textarea 
                  id="refinementPrompt" 
                  value={refinement.refinementPrompt} 
                  onChange={(e) => setRefinement({...refinement, refinementPrompt: e.target.value})} 
                  className="bg-purple-950/50 border-purple-500/30 h-24"
                  placeholder="Describe any changes or refinements you'd like to make to the character."
                />
              </div>
              
              {refinement.refinementPrompt && (
                <Button 
                  onClick={handleRefinementSubmit} 
                  disabled={isGenerating}
                  className="bg-purple-600 hover:bg-purple-700 w-full"
                >
                  {isGenerating ? 'Refining...' : 'Apply Refinements'}
                </Button>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                onClick={prevStep} 
                variant="outline" 
                className="border-purple-500/30 text-purple-300"
              >
                Back
              </Button>
              <Button 
                onClick={saveCharacter} 
                disabled={isGenerating}
                className="bg-green-600 hover:bg-green-700"
              >
                {isGenerating ? 'Saving...' : 'Save Character'}
              </Button>
            </CardFooter>
          </Card>
        );
      
      default:
        return null;
    }
  };
  
  // Progress indicator
  const renderProgress = () => {
    return (
      <div className="w-full bg-purple-900/20 h-2 rounded-full mb-6">
        <div 
          className="bg-green-400 h-2 rounded-full" 
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>
    );
  };
  
  const content = (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <h1 className="text-2xl font-bold text-green-400">Create New Character</h1>
      
      {renderProgress()}
      
      {renderStep()}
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
