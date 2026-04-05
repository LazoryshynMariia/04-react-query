import { useQuery, keepPreviousData } from '@tanstack/react-query'
import css from'./App.module.css'
import { fetchMovies } from '../../services/movieService'
import MovieGrid from '../MovieGrid/MovieGrid'
import SearchBar from '../SearchBar/SearchBar'
import { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import MovieModal from '../MovieModal/MovieModal'
import type { Movie } from "../../types/movie";
import ReactPaginateModule from "react-paginate";
import { type ReactPaginateProps } from "react-paginate";
import { type ComponentType } from "react";
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import Loader from '../Loader/Loader'

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

export default function App() {
 const [query, setQuery] = useState("");
 const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

 const openModal = (movie: Movie) => {
   setSelectedMovie(movie);
   setIsModalOpen(true);
 };

 const closeModal = () => {
   setIsModalOpen(false);
   setSelectedMovie(null);
 };

 const { data, isError, isLoading } = useQuery({
    queryKey: ['movies', query, currentPage],
    queryFn: () => fetchMovies(query, currentPage),
    enabled: query !== "",
    placeholderData: keepPreviousData,
 })
  
  const handleSearch = (newSearch: string) => {
    setQuery(newSearch);
    setCurrentPage(1);
  };
  
  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;
  
  useEffect(() => {
  if (data && movies.length === 0) {
    toast.error("No movies found for your request.");
  }
}, [data, movies.length ]);
  

  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {movies.length > 0 && <MovieGrid onSelect={openModal} movies={movies} />}
      {isModalOpen && selectedMovie && <MovieModal movie={selectedMovie} onClose={closeModal} />}
      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          forcePage={currentPage - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"/>
      )}
      <Toaster 
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            success: {
              style: {
                background: '#e2fbda',
                color: 'green'
              },
            },
            error: {
              style: {
                background: '#f7cccc',
                color: 'red'
              }
            }
          }}/>
    </>
  )
}
 