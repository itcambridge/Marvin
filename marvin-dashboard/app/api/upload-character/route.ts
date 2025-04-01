import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client with service role key to bypass RLS
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: NextRequest) {
  try {
    // Parse the JSON from the request
    const data = await request.json();
    
    // Validate the character data
    if (!data.display_name || !data.agent_name || !data.content) {
      return NextResponse.json(
        { error: 'Invalid character data. Required fields: display_name, agent_name, content' },
        { status: 400 }
      );
    }
    
    // Prepare the character data for insertion
    const characterData = {
      display_name: data.display_name,
      agent_name: data.agent_name,
      content: data.content,
      version: data.version || 1,
      is_active: data.is_active !== undefined ? data.is_active : true,
    };
    
    // Insert the character into the database
    const { data: insertedCharacter, error } = await supabase
      .from('characters')
      .insert(characterData)
      .select()
      .single();
    
    if (error) {
      console.error('Error saving character:', error);
      return NextResponse.json(
        { error: `Failed to save character: ${error.message}` },
        { status: 500 }
      );
    }
    
    return NextResponse.json(insertedCharacter, { status: 201 });
  } catch (error) {
    console.error('Error processing character upload:', error);
    return NextResponse.json(
      { error: 'Failed to process character upload' },
      { status: 500 }
    );
  }
}
