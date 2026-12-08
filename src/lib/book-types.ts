export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  cover_url: string;
  genre: string;
  publication_year: number;
  isbn?: string;
  created_at: string;
  updated_at: string;
}

export interface ShelfEntry {
  id: string;
  user_id: string;
  book_id: string;
  shelf: 'want_to_read' | 'currently_reading' | 'read';
  rating?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export const MOCK_BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'The Garden Between Pages',
    author: 'Maya Okonkwo',
    description: 'A poetic exploration of memory and the spaces between words. Through interconnected stories, Okonkwo weaves a tapestry of human connection across continents.',
    cover_url: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=450&fit=crop',
    genre: 'Literary Fiction',
    publication_year: 2024,
    isbn: '978-1234567890',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'book-2',
    title: 'A Map of Small Things',
    author: 'James Chen',
    description: 'An intimate portrait of obsession and belonging. Chen maps the hidden corners of a small town through the eyes of its forgotten residents.',
    cover_url: 'https://images.unsplash.com/photo-1495446815901-a7297e3ffe00?w=300&h=450&fit=crop',
    genre: 'Contemporary Fiction',
    publication_year: 2023,
    isbn: '978-0987654321',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'book-3',
    title: 'The Last Tea House',
    author: 'Priya Sharma',
    description: 'Set against the backdrop of Mumbai\'s changing skyline, this novel follows three generations of women bound by tea, tradition, and secrets.',
    cover_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop',
    genre: 'Historical Fiction',
    publication_year: 2024,
    isbn: '978-1122334455',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'book-4',
    title: 'Letters to a Future Reader',
    author: 'Elena Rodriguez',
    description: 'A collection of essays and letters exploring how books shape who we become. Rodriguez invites readers into her personal library and memories.',
    cover_url: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=450&fit=crop',
    genre: 'Essay',
    publication_year: 2023,
    isbn: '978-5566778899',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'book-5',
    title: 'Midnight in the Library',
    author: 'Sophie Larsson',
    description: 'A magical realist novel about a woman who discovers that libraries exist outside of time. Each floor holds a different era of human history.',
    cover_url: 'https://images.unsplash.com/photo-1515521596933-e8a08cb56444?w=300&h=450&fit=crop',
    genre: 'Fantasy',
    publication_year: 2024,
    isbn: '978-9988776655',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const GENRES = ['Literary Fiction', 'Contemporary Fiction', 'Historical Fiction', 'Essay', 'Fantasy'];
