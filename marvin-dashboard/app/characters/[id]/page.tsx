import CharacterDetailsClient from './client';

// This tells Next.js which IDs to pre-render
export async function generateStaticParams() {
  // In production, you might fetch these from your API
  return [];
}

// Server component
export default function CharacterDetailsPage({ params }: { params: { id: string } }) {
  return <CharacterDetailsClient id={params.id} />;
}
