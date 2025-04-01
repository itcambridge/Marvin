import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client with service role key to bypass RLS
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function DELETE(request: NextRequest) {
  try {
    // Get the character ID from the URL query parameters
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Character ID is required' },
        { status: 400 }
      );
    }
    
    // Delete the character from the database
    const { error } = await supabase
      .from('characters')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting character:', error);
      return NextResponse.json(
        { error: `Failed to delete character: ${error.message}` },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { message: 'Character deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing character deletion:', error);
    return NextResponse.json(
      { error: 'Failed to process character deletion' },
      { status: 500 }
    );
  }
}
