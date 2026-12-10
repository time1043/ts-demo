import { Movie } from '@/type'

interface MovieRepository {
  getMovies(): Promise<Movie[]>
  getMovie(id: number): Promise<Movie>
}

class TmdbMovieRepository implements MovieRepository {
  async getMovies(): Promise<Movie[]> {
    console.log('TmdbMovieRepository getMovies')
    return []
  }

  async getMovie(id: number): Promise<Movie> {
    console.log('TmdbMovieRepository getMovie')
    return { id, title: 'Inception', overview: 'A movie about dreams' }
  }
}

class MockMovieRepository implements MovieRepository {
  async getMovies(): Promise<Movie[]> {
    console.log('MockMovieRepository getMovies')
    return []
  }

  async getMovie(id: number): Promise<Movie> {
    console.log('MockMovieRepository getMovie')
    return { id, title: 'Mock Movie', overview: 'Mock overview' }
  }
}

async function showMovies(repository: MovieRepository) {
  const movies = await repository.getMovies()
  console.log(movies)
}

export function interfaceExample() {
  const repository = new TmdbMovieRepository()
  // const repository = new MockMovieRepository()

  showMovies(repository)
}
