
import { Publication } from '../types';

/**
 * Fetches the latest AI research papers from arXiv.
 * Uses corsproxy.io to bypass arXiv's lack of CORS support.
 */
export const fetchLatestAIPapers = async (limit: number = 6): Promise<Publication[]> => {
  // ArXiv categories: cs.AI (Artificial Intelligence), cs.LG (Machine Learning)
  const query = `search_query=cat:cs.AI+OR+cat:cs.LG&sortBy=submittedDate&sortOrder=descending&max_results=${limit}`;
  const targetUrl = `https://export.arxiv.org/api/query?${query}`;
  
  // CORS Proxy URL - corsproxy.io returns the text body directly
  const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;

  try {
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    
    const text = await response.text();
    if (!text || text.trim().length === 0) throw new Error('Empty response from proxy');

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, 'text/xml');
    
    // Check for XML parsing errors
    const parserError = xmlDoc.getElementsByTagName('parsererror');
    if (parserError.length > 0) {
      console.error('XML Parsing Error:', parserError[0].textContent);
      throw new Error('Invalid XML structure');
    }

    // Atom feed structure: <feed><entry>...
    const entries = xmlDoc.getElementsByTagName('entry');
    const papers: Publication[] = [];

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      
      const id = entry.getElementsByTagName('id')[0]?.textContent?.trim() || '';
      const title = entry.getElementsByTagName('title')[0]?.textContent?.replace(/\s+/g, ' ').trim() || '';
      const summary = entry.getElementsByTagName('summary')[0]?.textContent?.replace(/\s+/g, ' ').trim() || '';
      const published = entry.getElementsByTagName('published')[0]?.textContent || '';
      
      // Extract links
      let link = '';
      const links = entry.getElementsByTagName('link');
      for (let k = 0; k < links.length; k++) {
        const l = links[k];
        const rel = l.getAttribute('rel');
        const href = l.getAttribute('href');
        // 'alternate' rel is typically the abstract page in ArXiv Atom feed
        if (rel === 'alternate' || !rel) {
          link = href || '';
          break;
        }
      }

      // Extract authors
      const authorNodes = entry.getElementsByTagName('author');
      const authors: string[] = [];
      for (let j = 0; j < authorNodes.length; j++) {
        const name = authorNodes[j].getElementsByTagName('name')[0]?.textContent;
        if (name) authors.push(name.trim());
      }

      if (title && (link || id)) {
        papers.push({
          id,
          title,
          authors,
          published: published ? new Date(published).toLocaleDateString(undefined, { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          }) : 'Unknown Date',
          summary: summary.length > 300 ? summary.substring(0, 300) + '...' : summary,
          link: link || id
        });
      }
    }

    console.log(`ArXiv Uplink: Successfully decrypted ${papers.length} packets.`);
    return papers;
  } catch (error) {
    console.error('ArXiv System Failure:', error);
    return [];
  }
};
