import { Movie } from '@/type'

interface MovieRepository {
  getMovie(id: number): Promise<Movie>
}

abstract class BaseMovieRepository implements MovieRepository {
  protected cache = new Map<number, Movie>()

  protected log(message: string) {
    console.log(`[BaseMovieRepository] ${message}`)
  }

  async getMovie(id: number): Promise<Movie> {
    const cached = this.cache.get(id)
    if (cached) {
      this.log('Cache hit')
      return cached
    }

    this.log('Cache miss')
    const movie = await this.fetchMovie(id)
    this.cache.set(id, movie)

    return movie
  }

  protected abstract fetchMovie(id: number): Promise<Movie>
}

class TmdbMovieRepository extends BaseMovieRepository {
  async fetchMovie(id: number): Promise<Movie> {
    console.log('TmdbMovieRepository fetchMovie')
    return { id, title: 'Inception', overview: 'A movie about dreams' }
  }
}

class MockMovieRepository extends BaseMovieRepository {
  async fetchMovie(id: number): Promise<Movie> {
    console.log('MockMovieRepository fetchMovie')

    return { id, title: 'Mock Movie', overview: 'Mock overview' }
  }
}

export async function abstractClassExample() {
  const repository = new TmdbMovieRepository()

  await repository.getMovie(1)
  await repository.getMovie(1)
}
