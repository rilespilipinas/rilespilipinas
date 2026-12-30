// The words of the news summaries, one per row, for the search on the news page (see newsWords in src/lib/lists.js).
import { newsWords } from '../lib/lists.js';

export const getStaticPaths = () => [{ params: { id: newsWords.id } }];
export const GET = () => Response.json(newsWords.notes);
