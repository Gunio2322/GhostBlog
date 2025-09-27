import GhostContentAPI from '@tryghost/content-api';
import GhostAdminAPI from '@tryghost/admin-api';
import dotenv from 'dotenv';

// Załaduj zmienne środowiskowe
dotenv.config();

// Sprawdź czy mamy prawidłowe klucze API
const contentApiKey = process.env.GHOST_CONTENT_API_KEY;
const adminApiKey = process.env.GHOST_ADMIN_API_KEY;
const ghostUrl = process.env.GHOST_API_URL || 'http://localhost:2368';

// Konfiguracja Content API (do czytania) - tylko jeśli mamy klucz
let contentApi = null;
if (contentApiKey && contentApiKey.length === 26) {
  try {
    contentApi = new GhostContentAPI({
      url: ghostUrl,
      key: contentApiKey,
      version: 'v5.0'
    });
  } catch (error) {
    console.error('Błąd inicjalizacji Content API:', error.message);
  }
}

// Konfiguracja Admin API (do tworzenia/edycji) - tylko jeśli mamy klucz
let adminApi = null;
if (adminApiKey && adminApiKey.includes(':')) {
  try {
    adminApi = new GhostAdminAPI({
      url: ghostUrl,
      key: adminApiKey,
      version: 'v5.0'
    });
  } catch (error) {
    console.error('Błąd inicjalizacji Admin API:', error.message);
  }
}

// Service do operacji na postach
export const ghostService = {
  // Pobierz wszystkie posty
  async getAllPosts() {
    if (!contentApi) {
      console.log('Content API niedostępne, używam danych demo');
      return ghostService.getDemoPosts();
    }
    
    try {
      const posts = await contentApi.posts.browse({ include: 'tags,authors', limit: 'all', formats: 'html' });
      return posts;
    } catch (error) {
      console.error('Błąd pobierania wszystkich postów:', error);
      return ghostService.getDemoPosts();
    }
  },

  // Pobierz pojedynczy post po slug
  async getPostBySlug(slug) {
    if (!contentApi) {
      console.log('Content API niedostępne, używam danych demo');
      const demoPosts = ghostService.getDemoPosts();
      const demoPost = demoPosts.find(p => p.slug === slug);
      if (demoPost) {
        return demoPost;
      }
      throw new Error(`Post "${slug}" nie znaleziony w danych demo`);
    }
    
    try {
      const post = await contentApi.posts.read({ slug: slug }, { include: 'tags,authors', formats: 'html' });
      return post;
    } catch (error) {
      console.error('Błąd pobierania postu po slug:', error);
      throw error;
    }
  },

  // Pobierz post po ID
  async getPostById(id) {
    try {
      const post = await contentApi.posts.read({
        id
      }, {
        include: 'tags,authors'
      });
      return post;
    } catch (error) {
      console.error(`Błąd pobierania postu ${id}:`, error);
      throw error;
    }
  },

    // Stwórz nowy post (Admin API)
  async createPost(postData) {
    if (!adminApi) {
      throw new Error('Admin API niedostępne - sprawdź konfigurację klucza API');
    }
    
    try {
      // Używamy formatu Lexical dla Ghost 6.0+
      const content = postData.content || postData.html || '';
      
      const lexical = {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: content,
                  type: "text",
                  version: 1
                }
              ],
              direction: "ltr",
              format: "",
              indent: 0,
              type: "paragraph",
              version: 1
            }
          ],
          direction: "ltr",
          format: "",
          indent: 0,
          type: "root",
          version: 1
        }
      };

      const newPost = {
        title: postData.title,
        lexical: JSON.stringify(lexical),
        custom_excerpt: postData.excerpt, // Używamy custom_excerpt, nie excerpt
        status: postData.status || 'draft',
        featured: postData.featured || false,
        feature_image: postData.feature_image,
        tags: postData.tags || []
      };

      const post = await adminApi.posts.add(newPost);
      return post;
    } catch (error) {
      console.error('Błąd tworzenia postu:', error);
      throw error;
    }
  },

  // Zaktualizuj post (Admin API)
  async updatePost(id, postData) {
    if (!adminApi) {
      throw new Error('Admin API niedostępne - sprawdź konfigurację klucza API');
    }
    
    try {
      // Pobierz istniejący post żeby mieć jego aktualne dane
      const existingPost = await adminApi.posts.read({ id });
      
      // Używamy formatu Lexical dla Ghost 6.0+
      const content = postData.content || postData.html || '';
      
      // Tworzymy prosty format Lexical
      const lexical = {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: "normal",
                  style: "",
                  text: content,
                  type: "text",
                  version: 1
                }
              ],
              direction: "ltr",
              format: "",
              indent: 0,
              type: "paragraph",
              version: 1
            }
          ],
          direction: "ltr",
          format: "",
          indent: 0,
          type: "root",
          version: 1
        }
      };

      const updateData = {
        title: postData.title,
        lexical: JSON.stringify(lexical),
        custom_excerpt: postData.excerpt, // Używamy custom_excerpt, nie excerpt
        status: postData.status || existingPost.status || 'draft',
        featured: postData.featured !== undefined ? postData.featured : existingPost.featured,
        feature_image: postData.feature_image || existingPost.feature_image,
        tags: postData.tags || existingPost.tags || [],
        updated_at: existingPost.updated_at
      };

      const post = await adminApi.posts.edit({ id, ...updateData });
      return post;
    } catch (error) {
      console.error(`Błąd aktualizacji postu ${id}:`, error);
      throw error;
    }
  },

  // Usuń post (Admin API)
  async deletePost(id) {
    if (!adminApi) {
      throw new Error('Admin API niedostępne - sprawdź konfigurację klucza API');
    }
    
    try {
      await adminApi.posts.delete({id: id});
      return { success: true, message: `Post ${id} został usunięty` };
    } catch (error) {
      console.error(`Błąd usuwania postu ${id}:`, error);
      throw error;
    }
  },

  // Pobierz wszystkie tagi
  async getAllTags() {
    try {
      const tags = await contentApi.tags.browse({
        limit: 'all'
      });
      return tags;
    } catch (error) {
      console.error('Błąd pobierania tagów:', error);
      throw error;
    }
  },

  // Pobierz informacje o stronie
  async getSiteInfo() {
    try {
      const settings = await contentApi.settings.browse();
      return settings;
    } catch (error) {
      console.error('Błąd pobierania ustawień strony:', error);
      throw error;
    }
  },

  // Fallback demo posty gdy API nie działa
  getDemoPosts() {
    return [
      {
        id: 'demo-1',
        title: 'Brak połączenia z Ghost CMS',
        slug: 'brak-polaczenia',
        excerpt: 'Nie udało się połączyć z Ghost CMS. Sprawdź konfigurację API.',
        html: '<p>Aplikacja działa w trybie demo. Skonfiguruj klucze API Ghost, aby wyświetlić prawdziwe posty.</p>',
        published_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        featured: false,
        status: 'published',
        authors: [{ name: 'GhostBlog Demo', slug: 'demo' }],
        tags: [{ name: 'Demo', slug: 'demo' }],
        primary_author: { name: 'GhostBlog Demo', slug: 'demo' },
        primary_tag: { name: 'Demo', slug: 'demo' }
      }
    ];
  }
};

export default ghostService;